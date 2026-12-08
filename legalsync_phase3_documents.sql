-- LegalSync phase 3: documents, version history and controlled publishing.
-- Run manually in Supabase SQL Editor after reviewing this file.
-- Requires legalsync_phase2_schema.sql and legalsync_phase2_patch.sql.

create table if not exists public.legalsync_documents (
  id uuid primary key default gen_random_uuid(),
  shop_id uuid not null references public.legalsync_shops(id) on delete cascade,
  document_type text not null default 'vop' check (document_type in ('vop')),
  title text not null check (char_length(pg_catalog.btrim(title)) between 2 and 160),
  current_published_version_id uuid null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (shop_id, document_type)
);

create table if not exists public.legalsync_document_versions (
  id uuid primary key default gen_random_uuid(),
  document_id uuid not null references public.legalsync_documents(id) on delete cascade,
  version_number integer not null check (version_number > 0),
  content_html text not null check (char_length(pg_catalog.btrim(content_html)) > 0),
  change_summary text not null check (char_length(pg_catalog.btrim(change_summary)) between 2 and 500),
  status text not null default 'draft' check (status in ('draft', 'published')),
  created_by uuid not null references auth.users(id),
  approved_by uuid null references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  published_at timestamptz null,
  unique (document_id, version_number)
);

alter table public.legalsync_documents
  drop constraint if exists legalsync_documents_current_published_version_fk;
alter table public.legalsync_documents
  add constraint legalsync_documents_current_published_version_fk
  foreign key (current_published_version_id)
  references public.legalsync_document_versions(id)
  on delete set null
  deferrable initially deferred;

create index if not exists legalsync_documents_shop_idx
  on public.legalsync_documents(shop_id);
create index if not exists legalsync_versions_document_idx
  on public.legalsync_document_versions(document_id, version_number desc);
create index if not exists legalsync_versions_published_idx
  on public.legalsync_document_versions(document_id, published_at desc)
  where status = 'published';

alter table public.legalsync_documents enable row level security;
alter table public.legalsync_document_versions enable row level security;

drop policy if exists "LegalSync members can view own documents" on public.legalsync_documents;
create policy "LegalSync members can view own documents"
on public.legalsync_documents for select to authenticated
using (exists (
  select 1
  from public.legalsync_shops shop
  join public.legalsync_members member on member.account_id = shop.account_id
  where shop.id = legalsync_documents.shop_id
    and member.user_id = auth.uid()
));

drop policy if exists "LegalSync admins can view all documents" on public.legalsync_documents;
create policy "LegalSync admins can view all documents"
on public.legalsync_documents for select to authenticated
using (exists (
  select 1 from public.legalsync_admins admin where admin.user_id = auth.uid()
));

drop policy if exists "LegalSync members can view published versions" on public.legalsync_document_versions;
create policy "LegalSync members can view published versions"
on public.legalsync_document_versions for select to authenticated
using (
  status = 'published'
  and exists (
    select 1
    from public.legalsync_documents document
    join public.legalsync_shops shop on shop.id = document.shop_id
    join public.legalsync_members member on member.account_id = shop.account_id
    where document.id = legalsync_document_versions.document_id
      and member.user_id = auth.uid()
  )
);

drop policy if exists "LegalSync admins can view all versions" on public.legalsync_document_versions;
create policy "LegalSync admins can view all versions"
on public.legalsync_document_versions for select to authenticated
using (exists (
  select 1 from public.legalsync_admins admin where admin.user_id = auth.uid()
));

revoke all on table public.legalsync_documents from anon, authenticated;
revoke all on table public.legalsync_document_versions from anon, authenticated;
grant select on table public.legalsync_documents to authenticated;
grant select on table public.legalsync_document_versions to authenticated;

create or replace function public.legalsync_save_document_version(
  p_shop_id uuid,
  p_title text,
  p_content_html text,
  p_change_summary text,
  p_version_id uuid default null
) returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_document_id uuid;
  v_version_id uuid;
  v_next_version integer;
begin
  if v_user_id is null or not exists (
    select 1 from public.legalsync_admins admin where admin.user_id = v_user_id
  ) then raise exception 'Administrator access required'; end if;

  if not exists (select 1 from public.legalsync_shops shop where shop.id = p_shop_id) then
    raise exception 'Shop not found';
  end if;
  if pg_catalog.char_length(pg_catalog.btrim(p_title)) not between 2 and 160 then
    raise exception 'Invalid title';
  end if;
  if pg_catalog.char_length(pg_catalog.btrim(p_content_html)) < 1 then
    raise exception 'Document content is required';
  end if;
  if pg_catalog.char_length(pg_catalog.btrim(p_change_summary)) not between 2 and 500 then
    raise exception 'Invalid change summary';
  end if;

  insert into public.legalsync_documents(shop_id, document_type, title)
  values (p_shop_id, 'vop', pg_catalog.btrim(p_title))
  on conflict (shop_id, document_type) do update
    set title = excluded.title, updated_at = now()
  returning id into v_document_id;

  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtext(v_document_id::text));

  if p_version_id is not null then
    update public.legalsync_document_versions version
    set content_html = p_content_html,
        change_summary = pg_catalog.btrim(p_change_summary),
        updated_at = now()
    where version.id = p_version_id
      and version.document_id = v_document_id
      and version.status = 'draft'
    returning version.id into v_version_id;
    if v_version_id is null then raise exception 'Editable draft not found'; end if;
  else
    select coalesce(max(version.version_number), 0) + 1
      into v_next_version
    from public.legalsync_document_versions version
    where version.document_id = v_document_id;

    insert into public.legalsync_document_versions(
      document_id, version_number, content_html, change_summary, created_by
    ) values (
      v_document_id, v_next_version, p_content_html, pg_catalog.btrim(p_change_summary), v_user_id
    ) returning id into v_version_id;
  end if;

  return v_version_id;
end;
$$;

create or replace function public.legalsync_publish_document_version(
  p_version_id uuid
) returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_document_id uuid;
begin
  if v_user_id is null or not exists (
    select 1 from public.legalsync_admins admin where admin.user_id = v_user_id
  ) then raise exception 'Administrator access required'; end if;

  update public.legalsync_document_versions version
  set status = 'published', approved_by = v_user_id, published_at = now(), updated_at = now()
  where version.id = p_version_id and version.status = 'draft'
  returning version.document_id into v_document_id;

  if v_document_id is null then raise exception 'Publishable draft not found'; end if;

  update public.legalsync_documents document
  set current_published_version_id = p_version_id, updated_at = now()
  where document.id = v_document_id;

  return v_document_id;
end;
$$;

revoke all on function public.legalsync_save_document_version(uuid, text, text, text, uuid) from public, anon;
revoke all on function public.legalsync_publish_document_version(uuid) from public, anon;
grant execute on function public.legalsync_save_document_version(uuid, text, text, text, uuid) to authenticated;
grant execute on function public.legalsync_publish_document_version(uuid) to authenticated;

-- Assign an existing authenticated account as superadmin manually (replace e-mail):
-- insert into public.legalsync_admins(user_id)
-- select id from auth.users where lower(email) = lower('vas@email.sk')
-- on conflict (user_id) do nothing;

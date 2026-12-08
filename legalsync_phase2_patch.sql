-- LegalSync phase 2.2 security patch and admin foundation.
-- Run manually in Supabase SQL Editor only after review.

-- Remove client-side UPDATE capabilities that are not used in phase 2.
drop policy if exists "LegalSync owners can update their account" on public.legalsync_accounts;
drop policy if exists "LegalSync members can update shops in their account" on public.legalsync_shops;
revoke update on table public.legalsync_accounts from anon, authenticated;
revoke update on table public.legalsync_shops from anon, authenticated;

-- Harden the account activation function already used by the frontend.
create or replace function public.activate_legalsync_account(
  p_company_name text,
  p_ico text,
  p_contact_name text
) returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_account_id uuid;
begin
  if v_user_id is null then raise exception 'Authentication required'; end if;
  if pg_catalog.char_length(pg_catalog.btrim(p_company_name)) < 2 or pg_catalog.char_length(pg_catalog.btrim(p_company_name)) > 160 then raise exception 'Invalid company name'; end if;
  if pg_catalog.char_length(pg_catalog.btrim(p_ico)) < 4 or pg_catalog.char_length(pg_catalog.btrim(p_ico)) > 20 then raise exception 'Invalid ICO'; end if;
  if pg_catalog.char_length(pg_catalog.btrim(p_contact_name)) < 2 or pg_catalog.char_length(pg_catalog.btrim(p_contact_name)) > 160 then raise exception 'Invalid contact name'; end if;

  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtext(v_user_id::text));
  select member.account_id into v_account_id
  from public.legalsync_members as member
  where member.user_id = v_user_id;
  if v_account_id is not null then return v_account_id; end if;

  insert into public.legalsync_accounts(company_name, ico, contact_name)
  values (pg_catalog.btrim(p_company_name), pg_catalog.btrim(p_ico), pg_catalog.btrim(p_contact_name))
  returning id into v_account_id;

  insert into public.legalsync_members(account_id, user_id, role)
  values (v_account_id, v_user_id, 'owner');
  return v_account_id;
end;
$$;

revoke all on function public.activate_legalsync_account(text, text, text) from public;
revoke all on function public.activate_legalsync_account(text, text, text) from anon;
grant execute on function public.activate_legalsync_account(text, text, text) to authenticated;

-- Admin authorization is stored in the database, never in user metadata.
create table if not exists public.legalsync_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.legalsync_admins enable row level security;

drop policy if exists "LegalSync admins can verify themselves" on public.legalsync_admins;
create policy "LegalSync admins can verify themselves"
on public.legalsync_admins for select to authenticated
using (user_id = auth.uid());

drop policy if exists "LegalSync admins can view all accounts" on public.legalsync_accounts;
create policy "LegalSync admins can view all accounts"
on public.legalsync_accounts for select to authenticated
using (exists (
  select 1 from public.legalsync_admins as admin
  where admin.user_id = auth.uid()
));

drop policy if exists "LegalSync admins can view all shops" on public.legalsync_shops;
create policy "LegalSync admins can view all shops"
on public.legalsync_shops for select to authenticated
using (exists (
  select 1 from public.legalsync_admins as admin
  where admin.user_id = auth.uid()
));

revoke all on table public.legalsync_admins from anon, authenticated;
grant select on table public.legalsync_admins to authenticated;

-- Do not add administrators automatically. After this patch is applied,
-- assign an existing authenticated user manually by UUID, for example:
-- insert into public.legalsync_admins(user_id)
-- values ('00000000-0000-0000-0000-000000000000')
-- on conflict (user_id) do nothing;

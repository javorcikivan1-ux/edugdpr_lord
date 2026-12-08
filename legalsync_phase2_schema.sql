-- LegalSync phase 2: minimal tenant model, membership and shops.
-- PREPARED ONLY. Apply manually to the intended Supabase project after review.

create extension if not exists pgcrypto;

create table if not exists public.legalsync_accounts (
  id uuid primary key default gen_random_uuid(),
  company_name text not null check (char_length(trim(company_name)) between 2 and 160),
  ico text not null check (char_length(trim(ico)) between 4 and 20),
  contact_name text not null check (char_length(trim(contact_name)) between 2 and 160),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.legalsync_members (
  account_id uuid not null references public.legalsync_accounts(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null default 'owner' check (role in ('owner', 'member')),
  created_at timestamptz not null default now(),
  primary key (account_id, user_id),
  constraint legalsync_members_one_account_per_user unique (user_id)
);

create table if not exists public.legalsync_shops (
  id uuid primary key default gen_random_uuid(),
  account_id uuid not null references public.legalsync_accounts(id) on delete cascade,
  name text not null check (char_length(trim(name)) between 2 and 160),
  url text not null check (url ~* '^https?://[^[:space:]]+$'),
  platform text not null check (platform in ('Shoptet', 'WooCommerce', 'WordPress', 'Iná')),
  status text not null default 'pending_setup' check (status in ('pending_setup')),
  created_by uuid not null references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists legalsync_members_account_idx on public.legalsync_members(account_id);
create index if not exists legalsync_shops_account_idx on public.legalsync_shops(account_id);

alter table public.legalsync_accounts enable row level security;
alter table public.legalsync_members enable row level security;
alter table public.legalsync_shops enable row level security;

drop policy if exists "LegalSync members can view their account" on public.legalsync_accounts;
create policy "LegalSync members can view their account"
on public.legalsync_accounts for select to authenticated
using (exists (
  select 1 from public.legalsync_members m
  where m.account_id = legalsync_accounts.id and m.user_id = auth.uid()
));

drop policy if exists "LegalSync owners can update their account" on public.legalsync_accounts;
create policy "LegalSync owners can update their account"
on public.legalsync_accounts for update to authenticated
using (exists (
  select 1 from public.legalsync_members m
  where m.account_id = legalsync_accounts.id and m.user_id = auth.uid() and m.role = 'owner'
))
with check (exists (
  select 1 from public.legalsync_members m
  where m.account_id = legalsync_accounts.id and m.user_id = auth.uid() and m.role = 'owner'
));

drop policy if exists "LegalSync members can view account memberships" on public.legalsync_members;
create policy "LegalSync members can view account memberships"
on public.legalsync_members for select to authenticated
using (user_id = auth.uid());

drop policy if exists "LegalSync members can view shops" on public.legalsync_shops;
create policy "LegalSync members can view shops"
on public.legalsync_shops for select to authenticated
using (exists (
  select 1 from public.legalsync_members m
  where m.account_id = legalsync_shops.account_id and m.user_id = auth.uid()
));

drop policy if exists "LegalSync members can create shops in their account" on public.legalsync_shops;
create policy "LegalSync members can create shops in their account"
on public.legalsync_shops for insert to authenticated
with check (
  created_by = auth.uid()
  and exists (
    select 1 from public.legalsync_members m
    where m.account_id = legalsync_shops.account_id and m.user_id = auth.uid()
  )
);

drop policy if exists "LegalSync members can update shops in their account" on public.legalsync_shops;
create policy "LegalSync members can update shops in their account"
on public.legalsync_shops for update to authenticated
using (exists (
  select 1 from public.legalsync_members m
  where m.account_id = legalsync_shops.account_id and m.user_id = auth.uid()
))
with check (exists (
  select 1 from public.legalsync_members m
  where m.account_id = legalsync_shops.account_id and m.user_id = auth.uid()
));

create or replace function public.activate_legalsync_account(
  p_company_name text,
  p_ico text,
  p_contact_name text
) returns uuid
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_user_id uuid := auth.uid();
  v_account_id uuid;
begin
  if v_user_id is null then raise exception 'Authentication required'; end if;
  if char_length(trim(p_company_name)) < 2 or char_length(trim(p_company_name)) > 160 then raise exception 'Invalid company name'; end if;
  if char_length(trim(p_ico)) < 4 or char_length(trim(p_ico)) > 20 then raise exception 'Invalid ICO'; end if;
  if char_length(trim(p_contact_name)) < 2 or char_length(trim(p_contact_name)) > 160 then raise exception 'Invalid contact name'; end if;

  perform pg_advisory_xact_lock(hashtext(v_user_id::text));
  select account_id into v_account_id from public.legalsync_members where user_id = v_user_id;
  if v_account_id is not null then return v_account_id; end if;

  insert into public.legalsync_accounts(company_name, ico, contact_name)
  values (trim(p_company_name), trim(p_ico), trim(p_contact_name))
  returning id into v_account_id;

  insert into public.legalsync_members(account_id, user_id, role)
  values (v_account_id, v_user_id, 'owner');
  return v_account_id;
end;
$$;

revoke all on function public.activate_legalsync_account(text, text, text) from public;
grant execute on function public.activate_legalsync_account(text, text, text) to authenticated;

grant select, update on public.legalsync_accounts to authenticated;
grant select on public.legalsync_members to authenticated;
grant select, insert, update on public.legalsync_shops to authenticated;

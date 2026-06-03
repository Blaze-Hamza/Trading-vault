-- ══════════════════════════════════════════════════════════════════
--  TRADING VAULT — COMPLETE SUPABASE SCHEMA  (idempotent, re-runnable)
--  Supabase Dashboard → SQL Editor → paste all → Run
-- ══════════════════════════════════════════════════════════════════

-- ── PROFILES ─────────────────────────────────────────────────────
create table if not exists profiles (
  id          uuid references auth.users on delete cascade primary key,
  email       text,
  tier        text not null default 'FREE' check (tier in ('FREE','VAULT')),
  is_admin    boolean not null default false,
  created_at  timestamptz default now(),
  updated_at  timestamptz default now()
);
alter table profiles enable row level security;

-- ── SECURITY-DEFINER HELPER ───────────────────────────────────────
-- Reads profiles WITHOUT triggering RLS → no infinite recursion.
-- All admin checks must go through this function.
create or replace function is_current_user_admin()
returns boolean
language sql
security definer          -- runs as function owner, bypasses RLS
stable
set search_path = public
as $$
  select coalesce(
    (select is_admin from profiles where id = auth.uid() limit 1),
    false
  );
$$;
grant execute on function is_current_user_admin to authenticated;

-- ── PROFILES POLICIES ─────────────────────────────────────────────
drop policy if exists "Users read own profile"   on profiles;
drop policy if exists "Users insert own profile" on profiles;
drop policy if exists "Users update own profile" on profiles;
drop policy if exists "Admins read all profiles" on profiles;
drop policy if exists "Admin update any profile" on profiles;

-- Every user can read/write their own row
create policy "Users read own profile"   on profiles for select using (auth.uid() = id);
create policy "Users insert own profile" on profiles for insert with check (auth.uid() = id);
create policy "Users update own profile" on profiles for update using (auth.uid() = id);

-- Admin reads ALL rows (uses helper → no recursion)
create policy "Admins read all profiles" on profiles for select
  using (is_current_user_admin());

-- Admin updates ANY row (tier upgrades, etc.)
create policy "Admin update any profile" on profiles for update
  using   (is_current_user_admin())
  with check (is_current_user_admin());

-- ── AUTO-CREATE PROFILE ON SIGNUP ────────────────────────────────
create or replace function handle_new_user()
returns trigger language plpgsql security definer as $$
begin
  insert into profiles (id, email, tier, is_admin)
  values (
    new.id,
    new.email,
    'FREE',
    lower(new.email) = 'amhamzafaiz185@gmail.com'   -- hardcoded admin email
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure handle_new_user();

-- ── USER DATA (per-user key-value) ───────────────────────────────
create table if not exists user_data (
  user_id    uuid references auth.users on delete cascade,
  key        text not null,
  value      text,
  updated_at timestamptz default now(),
  primary key (user_id, key)
);
alter table user_data enable row level security;
drop policy if exists "Users manage own data"    on user_data;
drop policy if exists "Admin read all user_data" on user_data;
create policy "Users manage own data"    on user_data for all using (auth.uid() = user_id);
create policy "Admin read all user_data" on user_data for select using (is_current_user_admin());

-- ── DAILY BIASES ─────────────────────────────────────────────────
create table if not exists daily_biases (
  id         uuid default gen_random_uuid() primary key,
  created_at timestamptz default now(),
  bias_data  jsonb not null,
  posted_by  uuid references auth.users
);
alter table daily_biases enable row level security;
drop policy if exists "Vault read biases"  on daily_biases;
drop policy if exists "Admin insert biases" on daily_biases;
drop policy if exists "Admin delete biases" on daily_biases;
-- Vault members: check their own profile tier (safe — filters to auth.uid() = id, not recursive)
create policy "Vault read biases" on daily_biases for select
  using (
    is_current_user_admin()
    or exists (select 1 from profiles where id = auth.uid() and tier = 'VAULT')
  );
create policy "Admin insert biases" on daily_biases for insert
  with check (is_current_user_admin());
create policy "Admin delete biases" on daily_biases for delete
  using (is_current_user_admin());

alter publication supabase_realtime add table daily_biases;

-- ── SETUP OF THE DAY ─────────────────────────────────────────────
create table if not exists sotd (
  id         uuid default gen_random_uuid() primary key,
  created_at timestamptz default now(),
  sotd_data  jsonb not null,
  posted_by  uuid references auth.users
);
alter table sotd enable row level security;
drop policy if exists "Vault read sotd"  on sotd;
drop policy if exists "Admin insert sotd" on sotd;
drop policy if exists "Admin delete sotd" on sotd;
create policy "Vault read sotd" on sotd for select
  using (
    is_current_user_admin()
    or exists (select 1 from profiles where id = auth.uid() and tier = 'VAULT')
  );
create policy "Admin insert sotd" on sotd for insert
  with check (is_current_user_admin());
create policy "Admin delete sotd" on sotd for delete
  using (is_current_user_admin());

alter publication supabase_realtime add table sotd;

-- ── PAYMENTS ─────────────────────────────────────────────────────
create table if not exists payments (
  id                   uuid default gen_random_uuid() primary key,
  user_id              uuid references auth.users on delete set null,
  created_at           timestamptz default now(),
  phone                text not null,
  amount               integer not null default 5000,
  checkout_request_id  text unique,
  merchant_request_id  text,
  status               text not null default 'pending' check (status in ('pending','completed','failed')),
  result_code          text,
  result_desc          text
);
alter table payments enable row level security;
drop policy if exists "Users read own payments"  on payments;
drop policy if exists "Service insert payments"  on payments;
drop policy if exists "Service update payments"  on payments;
drop policy if exists "Admin read all payments"  on payments;
drop policy if exists "Admin update payments"    on payments;
create policy "Users read own payments"  on payments for select using (auth.uid() = user_id);
create policy "Service insert payments"  on payments for insert with check (true);
create policy "Service update payments"  on payments for update using (true);
create policy "Admin read all payments"  on payments for select using (is_current_user_admin());
create policy "Admin update payments"    on payments for update using (is_current_user_admin());

-- ── NOTIFICATIONS ────────────────────────────────────────────────
create table if not exists notifications (
  id         uuid default gen_random_uuid() primary key,
  created_at timestamptz default now(),
  title      text not null,
  body       text not null,
  posted_by  uuid references auth.users,
  is_active  boolean not null default true
);
alter table notifications enable row level security;
drop policy if exists "Members read notifications" on notifications;
drop policy if exists "Admin manage notifications"  on notifications;
drop policy if exists "Admin update notifications"  on notifications;
create policy "Members read notifications" on notifications for select
  using (auth.uid() is not null and is_active = true);
create policy "Admin manage notifications" on notifications for insert
  with check (is_current_user_admin());
create policy "Admin update notifications" on notifications for update
  using (is_current_user_admin());

alter publication supabase_realtime add table notifications;

-- ══════════════════════════════════════════════════════════════════
--  ADMIN RPC FUNCTIONS  (security definer → fully bypass RLS)
--  Used by AdminDashboard to guarantee admin-level access
-- ══════════════════════════════════════════════════════════════════

-- Returns all profiles (admin only; non-admins get zero rows)
create or replace function admin_get_profiles()
returns setof profiles
language sql
security definer
stable
set search_path = public
as $$
  select * from profiles
  where is_current_user_admin()
  order by created_at desc;
$$;
grant execute on function admin_get_profiles to authenticated;

-- Returns v20_trades rows for all users (admin only)
create or replace function admin_get_trades()
returns table (user_id uuid, value text)
language sql
security definer
stable
set search_path = public
as $$
  select user_id, value
  from   user_data
  where  key = 'v20_trades'
  and    is_current_user_admin();
$$;
grant execute on function admin_get_trades to authenticated;

-- ══════════════════════════════════════════════════════════════════
--  POST-SETUP COMMANDS (run once after applying schema)
-- ══════════════════════════════════════════════════════════════════
-- 1. Force-set admin profile (in case trigger didn't fire on first signup):
--    update profiles set is_admin = true, tier = 'VAULT'
--    where email = 'amhamzafaiz185@gmail.com';
--
-- 2. Verify:
--    select id, email, tier, is_admin from profiles;
-- ══════════════════════════════════════════════════════════════════

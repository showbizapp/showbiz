-- Align RLS for signup bootstrap and core reads
-- profiles: allow users to read/update own profile
alter table profiles enable row level security;

drop policy if exists "Users can read own profile" on profiles;
create policy "Users can read own profile" on profiles
  for select using (id = auth.uid());

drop policy if exists "Users can update own profile" on profiles;
create policy "Users can update own profile" on profiles
  for update using (id = auth.uid()) with check (id = auth.uid());

-- tenant_members: allow user to read own memberships (fixes self-referential select policy)
drop policy if exists "Membros s�� vǦem membros do seu tenant" on tenant_members;
drop policy if exists "Users can read own memberships" on tenant_members;
create policy "Users can read own memberships" on tenant_members
  for select using (profile_id = auth.uid());

-- tenants: allow read by membership
drop policy if exists "Utilizadores s�� vǦem os seus tenants" on tenants;
drop policy if exists "Users can read own tenants" on tenants;
create policy "Users can read own tenants" on tenants
  for select using (
    exists (
      select 1 from tenant_members tm
      where tm.tenant_id = tenants.id and tm.profile_id = auth.uid()
    )
  );

-- artist_search_index unique for ON CONFLICT in trigger
create unique index if not exists uq_artist_search_artist_dna_id on artist_search_index(artist_dna_id);

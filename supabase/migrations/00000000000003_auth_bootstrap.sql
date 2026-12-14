-- Bootstrap profile + tenant + owner membership on auth signup
-- Reads optional metadata: full_name, artist_name

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_full_name text;
  v_artist_name text;
  v_tenant_name text;
  v_base_slug text;
  v_slug text;
  v_tenant_id uuid;
begin
  v_full_name := nullif(trim(coalesce(new.raw_user_meta_data ->> 'full_name', '')), '');
  v_artist_name := nullif(trim(coalesce(new.raw_user_meta_data ->> 'artist_name', '')), '');

  insert into public.profiles (id, full_name, phone, updated_at)
  values (new.id, v_full_name, new.phone, now())
  on conflict (id) do update
    set full_name = excluded.full_name,
        phone = coalesce(excluded.phone, public.profiles.phone),
        updated_at = now();

  v_tenant_name := coalesce(v_artist_name, v_full_name, split_part(new.email, '@', 1), 'Artista');
  v_base_slug := lower(regexp_replace(v_tenant_name, '[^a-zA-Z0-9]+', '-', 'g'));
  v_base_slug := regexp_replace(v_base_slug, '(^-+|-+$)', '', 'g');
  if v_base_slug is null or v_base_slug = '' then
    v_base_slug := 'artista';
  end if;
  v_slug := v_base_slug || '-' || substr(replace(new.id::text, '-', ''), 1, 8);

  insert into public.tenants (name, slug)
  values (v_tenant_name, v_slug)
  returning id into v_tenant_id;

  insert into public.tenant_members (tenant_id, profile_id, role)
  values (v_tenant_id, new.id, 'owner')
  on conflict (tenant_id, profile_id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

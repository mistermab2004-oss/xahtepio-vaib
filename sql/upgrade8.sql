alter table items add column if not exists pos double precision;
alter table profiles drop constraint if exists profiles_role_check;
-- своя роль получает права той роли, которую указал Бог
create or replace function myrole() returns text language sql stable security definer set search_path=public as $$
 select coalesce((select case when p.role in('god','hunterio','mudon','bread','leps','demon') then p.role
   else coalesce((select case when s.value->p.role->>'base' in('hunterio','mudon','bread','leps') then s.value->p.role->>'base' end from settings s where s.key='roles'),'leps') end
  from profiles p where p.id=auth.uid()),'guest')$$;
create policy g1 on settings as restrictive for insert with check(key not in('roles','statuses','archives') or myrole()='god');
create policy g2 on settings as restrictive for update using(key not in('roles','statuses','archives') or myrole()='god');
create policy g3 on settings as restrictive for delete using(key not in('roles','statuses','archives') or myrole()='god');

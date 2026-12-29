alter table items add column if not exists arch text default 'hunter';
alter table items add column if not exists yt text;
alter table personal add column if not exists yt text;
create or replace function move_item(i text,c text,s text) returns void language plpgsql security definer set search_path=public as $$begin
 if myrole() not in('god','hunterio','mudon','bread') then raise exception 'Недостаточно прав'; end if;
 if c='recommendations' then raise exception 'Нельзя'; end if;
 update items set cat=c,sub=s where id=i and not pending; end$$;
drop policy if exists cats on settings;
create policy cats on settings for all using(key like 'cats:%' and myrole() in('god','hunterio','mudon')) with check(key like 'cats:%' and myrole() in('god','hunterio','mudon'));

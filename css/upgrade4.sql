alter table profiles add column if not exists style jsonb default '{}' check(length(style::text)<5000);
create table decor(id bigint generated always as identity primary key, kind text not null, name text check(length(name)<=40), data jsonb not null check(length(data::text)<5000), site boolean default false, owner uuid default auth.uid() references profiles on delete cascade);
alter table decor enable row level security;
create policy r on decor for select using(site or owner=auth.uid());
create policy i on decor for insert with check(owner=auth.uid() and myrole()<>'demon' and (not site or myrole()='god'));
create policy d on decor for delete using(owner=auth.uid() or myrole()='god');
grant select on decor to anon, authenticated;
grant insert, delete on decor to authenticated;
create function user_favs(u uuid) returns setof text language sql stable security definer set search_path=public as $$
 select item_id from favorites where user_id=u and (u=auth.uid() or exists(select 1 from profiles where id=u and style->>'favOpen'='true'))$$;
grant execute on function user_favs(uuid) to anon, authenticated;
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('media','media',true,5242880,array['image/png','image/jpeg','image/gif','image/webp']) on conflict(id) do nothing;
create policy media_add on storage.objects for insert to authenticated with check(bucket_id='media' and (storage.foldername(name))[1]=auth.uid()::text and public.myrole()<>'demon');

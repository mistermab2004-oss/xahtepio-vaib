create table albums(id bigint generated always as identity primary key, arch text not null, title text not null check(length(title)<=60), owner bigint not null, album text not null, hidden boolean default true, viewers uuid[] default '{}', roles text[] default '{}');
alter table albums enable row level security;
create policy r on albums for select using(not hidden or myrole()='god' or auth.uid()=any(viewers) or myrole()=any(roles) or exists(select 1 from profiles p where p.id=auth.uid() and p.role=any(roles)));
create policy w on albums for all using(myrole()='god') with check(myrole()='god');
grant select on albums to anon, authenticated;
grant insert, update, delete on albums to authenticated;

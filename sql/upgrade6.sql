alter table items add column if not exists extra jsonb default '[]';
create or replace function set_statuses(i text, st jsonb) returns void language plpgsql security definer set search_path=public as $$
declare it items; rule jsonb; who jsonb; lim int;
begin
 select * into it from items where id=i and not pending;
 if it.id is null then raise exception 'Карточка не найдена'; end if;
 select e into rule from settings s, jsonb_array_elements(s.value) e where s.key='cats:'||coalesce(it.arch,'hunter') and e->>'k'=it.cat;
 who := coalesce(rule->'who', case when it.cat in('fnf','mods','comics','reactions') then '["god","hunterio","mudon","bread"]'::jsonb else '[]'::jsonb end);
 lim := least(coalesce((rule->>'max')::int,1),3);
 if myrole()<>'god' and (myrole()='demon' or not who ? myrole()) then raise exception 'Недостаточно прав'; end if;
 if jsonb_array_length(st)>lim or length(st::text)>600 then raise exception 'Слишком много статусов'; end if;
 update items set status=coalesce(left(st->0->>'t',50),''), color=coalesce(left(st->0->>'c',7),''), extra=coalesce(st-0,'[]'::jsonb) where id=i;
end$$;
grant execute on function set_statuses(text,jsonb) to authenticated;
drop function if exists set_status(text,text,text);
update storage.buckets set file_size_limit=20971520, allowed_mime_types=array['image/png','image/jpeg','image/gif','image/webp','audio/mpeg','audio/mp4','audio/x-m4a','audio/aac','audio/ogg','audio/wav','audio/webm','audio/flac'] where id='media';

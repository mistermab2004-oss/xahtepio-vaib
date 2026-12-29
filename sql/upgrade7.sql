create or replace function set_statuses(i text, st jsonb) returns void language plpgsql security definer set search_path=public as $$
declare it items; rule jsonb; sr jsonb; who jsonb; lim int;
begin
 select * into it from items where id=i and not pending;
 if it.id is null then raise exception 'Карточка не найдена'; end if;
 select e into rule from settings s, jsonb_array_elements(s.value) e where s.key='cats:'||coalesce(it.arch,'hunter') and e->>'k'=it.cat;
 sr := rule->'s'->it.sub;
 who := coalesce(sr->'who', rule->'who', case when it.cat in('fnf','mods','comics','reactions') or (coalesce(it.arch,'hunter')='hunter' and it.cat='other' and it.sub in('films','otherActivity')) then '["god","hunterio","mudon","bread"]'::jsonb else '[]'::jsonb end);
 lim := least(coalesce((sr->>'max')::int,(rule->>'max')::int,1),3);
 if myrole()<>'god' and (myrole()='demon' or not who ? myrole()) then raise exception 'Недостаточно прав'; end if;
 if jsonb_array_length(st)>lim or length(st::text)>600 then raise exception 'Слишком много статусов'; end if;
 update items set status=coalesce(left(st->0->>'t',50),''), color=coalesce(left(st->0->>'c',7),''), extra=coalesce(st-0,'[]'::jsonb) where id=i;
end$$;

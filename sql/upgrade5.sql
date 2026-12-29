alter table comments drop constraint if exists comments_body_check;
alter table messages drop constraint if exists messages_body_check;
alter table comments add constraint comments_body_check check(length(body) between 1 and 3000);
alter table messages add constraint messages_body_check check(length(body) between 1 and 3000);

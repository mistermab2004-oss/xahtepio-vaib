# Хантарио Вайб — как запустить
1. supabase.com → New project (бесплатно).
2. Authentication → Sign In / Providers → Email: **выключить "Confirm email"**.
3. SQL Editor → вставить весь `sql/setup.sql` → Run (один раз).
4. Project Settings → API Keys: Project URL и publishable key → в `js/config.js`.
5. Залить все файлы в репозиторий (замени старые, удали user/frick/samanta.png).
6. Зарегистрируйся на сайте, потом в SQL Editor: `update profiles set role='god' where login='Mister MAB';`

Ссылка другу: https://mistermab2004-oss.github.io/xahtepio-vaib/
Бесплатный проект Supabase засыпает примерно после недели без активности — тогда нажми Restore в панели.
Забытый пароль по почте не восстановить (почта не используется).

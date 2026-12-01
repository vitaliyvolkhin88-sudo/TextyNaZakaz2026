# Проверка TextyNaZakaz2026 — 1 декабря 2026

## GitHub

- Репозиторий: https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026
- Ветка по умолчанию: main; репозиторий public, не archived и не disabled.
- Последний commit на момент проверки: [ee8e5015](https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/commit/ee8e5015f27f444bef0e6fe3ad985c9e43bb3a53), 30 ноября 2026, 08:16:28 UTC.
- Последний GitHub Actions run после сегодняшних документальных изменений: [#152](https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/actions/runs/46552136435), completed / success на HEAD d3521d6b3f8e24b4180b9265b36e2d301a36b076. Шаги npm test и Verify website entry points завершились успешно. Ответ API не показывает число отдельных тестов; число не заявляется. Предыдущий run #146 также завершился success.
- Проверен api/webhook.js: BOT_TOKEN, ADMIN_CHAT_ID и WEBHOOK_SECRET читаются из process.env; в исходнике нет открытых значений секретов.
- В обработчике остаётся известный риск: catch возвращает HTTP 200 после ошибки Telegram. Не менять retry-поведение без постоянного хранилища и идемпотентной обработки update_id, иначе после частичного успеха возможны дубли.

## Vercel

- Команда TextyNaZakaz2026 найдена; тариф команды — Hobby.
- list_projects для команды вернул 0 проектов.
- list_deployments вернул 0 развёртываний.
- get_git_deployment_context вернул пустой linkedProjects; Git-проект не привязан.
- open_deployments для репозитория ответил, что нет связанного Vercel-проекта и preview deployment.
- get_deployment и попытка получить содержимое https://texstnazakaz2026.vercel.app/api/webhook через Vercel connector завершились 404: deployment не найден или подключение не имеет к нему доступа.
- Следовательно, доступный Vercel connector не подтверждает текущий production deployment. GitHub commit check со статусом success не заменяет проверку живого сайта.
- Не создавать проект и не включать платный план автоматически. Сохранённое решение по хостингу остаётся в README: Vercel Hobby нельзя использовать для коммерческого production; Vercel Pro платный, Netlify Free требует адаптации webhook и отдельной защиты dashboard.

## Telegram

- Живой Telegram API / webhook не проверен: в текущем подключении нет Telegram-инструмента и нет безопасного канала чтения BotFather token.
- Публичная ссылка на бота: https://t.me/TextyNaZakaz2026Bot
- Ссылка и наличие исходного кода не доказывают, что webhook установлен, бот отвечает или заявки пересылаются.
- Не раскрывать и не просить отправлять токен в чат. Проверять только через защищённые переменные и Telegram Bot API из доверенной среды владельца.

## Панель учёта

- dashboard.html хранит записи в localStorage одного браузера, не синхронизируется с Telegram и не является общей базой.
- В самом HTML нет авторизации. noindex не защищает доступ. Не публиковать dashboard открыто; до production нужен отдельный private project или серверная авторизация.
- Не хранить в панели пароли, коды, банковские реквизиты и другие секреты.

## Безопасные изменения этого запуска

- Добавлен ежедневный research report, отдельный файл черновиков и synthetic localization QA demo.
- Добавлена запись в CSV ledger.
- Изменения кода webhook, production-настроек и секретов не выполнялись.


## Дополнительная техническая проверка — 1 декабря 2026

### GitHub / Netlify migration

Подготовлен и сохранён в репозитории путь миграции на Netlify:

- `netlify.toml`: build command `npm run build:netlify`, public output `dist/`, functions directory `netlify/functions`, Node.js 24 и rewrite `/api/webhook` на Netlify Function.
- `netlify/functions/telegram-webhook.js`: адаптер формата Netlify event/response к существующему `api/webhook.js`; нормализует заголовки, ограничивает body 256 KiB, отклоняет malformed JSON и методы кроме GET/POST.
- `scripts/build-netlify.js`: формирует allowlist только из `index.html`, `index-en.html` и демонстрационного Markdown-файла.
- Публичная сборка намеренно не содержит `dashboard.html`, `dashboard-utils.js`, `api/`, `leads/`, тесты и README.
- Добавлены 8 тестов для адаптера, сборки и защиты пути; workflow теперь выполняет `npm run build:netlify` и проверяет отсутствие приватных файлов в dist.
- Проверка содержимого GitHub подтвердила, что файлы и workflow сохранены. Доступный GitHub connector в этом запуске не показывает список push workflow runs; commit status показывает только Vercel check, поэтому новый CI run нельзя честно объявить успешным до появления результата GitHub Actions.

### Vercel

- `get_git_deployment_context`: команда `texty-na-zakaz2026`, team ID `team_sx2uuXdbn0gR50qGCAZZ8E1Z`, plan Hobby, `linkedProjects=[]`, `originConnections=[]`.
- `open_deployments` для репозитория ответил: нет связанного Vercel project и нет preview deployment.
- Не создавать коммерческий Production на Vercel Hobby; Pro требует платного решения. Создание проекта не выполнялось.

### Netlify — юридические и эксплуатационные ограничения

- Netlify официально разрешает коммерческие проекты на Free в опубликованном описании Free plan: https://www.netlify.com/blog/introducing-netlify-free-plan/
- Текущий Free credit plan: 300 credits/month, hard limit; production deploy 15 credits, bandwidth 20 credits/GB, web requests 2 credits/10,000, compute 10 credits/GB-hour. При превышении лимита сайты приостанавливаются до следующего цикла; SLA на Free нет.
- Netlify Functions по умолчанию работают в Ohio (`cmh`). Выбор EU Frankfurt (`fra`) для Functions доступен только на Pro/Enterprise: https://docs.netlify.com/build/functions/configuration/
- Поэтому до включения Telegram webhook нужно проверить DPA/transfer safeguards и GDPR-основание для передачи персональных данных в США. Если требуется гарантированная EU data residency, Netlify Free не подходит для webhook; можно использовать Free только для статической публичной страницы без приёма заявок либо выбрать хостинг с подходящей EU-региональной конфигурацией.
- Netlify AUP запрещает использовать Functions/Blobs/Database для сбора или обработки платёжных карточных данных; карточные платежи должны проходить на PCI DSS hosted payment page, если они появятся.
- Ни аккаунт Netlify, ни сайт, ни deploy не созданы. В текущем наборе подключений нет Netlify action. Нужен вход владельца в Netlify и ручное связывание GitHub; секреты вводить только в защищённых настройках Netlify.

### Telegram / dashboard

- Реальный webhook не проверен.
- В существующем `api/webhook.js` catch всё ещё возвращает HTTP 200 после ошибки Telegram. Не включать боевой приём заявок до постоянного хранилища и идемпотентности `update_id`.
- Dashboard не публикуется Netlify allowlist build; это защищает его от случайного публичного размещения. Сам dashboard по-прежнему локальный и без авторизации.

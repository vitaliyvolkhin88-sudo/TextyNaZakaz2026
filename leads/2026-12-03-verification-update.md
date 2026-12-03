# Проверка TextyNaZakaz2026 — 3 декабря 2026

## GitHub

- Репозиторий: https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026
- Ветка: main; репозиторий public, не archived.
- Подключение GitHub имеет права admin/maintain/push на этот репозиторий.
- Последний commit на момент проверки: caaf11f2e65a0a5d0004b8ce65a4f1a1e9f31bf8 — “Update December 2 lead and draft counts”.
- Для этого commit GitHub Actions run 46831645563 завершился completed/success.
- После обновлений 3 декабря commit f8e822fc7560a89dfcba85f148de1449cc31d59e прошёл GitHub Actions run #47016189580: `npm test`, проверка entry points, curated Netlify build и исключение dashboard/leads/api/README из публичной сборки завершились success.
- GitHub combined status содержит context “Vercel: success”, но это само по себе не доказывает наличие доступного Production deployment.

## Vercel

- list_projects для team slug texty-na-zakaz2026 вернул 0 проектов.
- list_deployments для той же команды вернул 0 развёртываний.
- get_project для имени texstnazakaz2026 вернул 404 not_found.
- get_deployment для ID из прежнего Vercel check 8UjjZj6KevV58jZVmAd1h2hcRfXC вернул 404 not_found.
- Следовательно, на 3 декабря активный Vercel project/deployment и Production URL не подтверждены. Старый GitHub status context “Vercel success” не следует считать подтверждением живого сайта.
- Не создавал новый платный проект, не менял тариф, не открывал и не выводил значения environment variables.

## Telegram

- Публичная ссылка: https://t.me/TextyNaZakaz2026Bot
- Ссылка не открылась через доступный web-preview; это не доказывает, что сам бот не работает.
- Токен BOT_TOKEN не извлекался и не раскрывался; подключённого безопасного Telegram API-инструмента нет.
- Исходник api/webhook.js проверен. BOT_TOKEN, ADMIN_CHAT_ID и WEBHOOK_SECRET читаются из environment variables; заголовок Telegram secret token проверяется.
- Известная проблема: catch возвращает HTTP 200 даже после ошибки Telegram. Не менять retry-поведение без постоянного хранилища и идемпотентной обработки update_id, иначе Telegram retries могут создать дубли.
- Живой webhook, /start и пересылка заявок не проверены.

## Панель и публикация

- Панель dashboard.html использует localStorage одного браузера; это не общая база и не синхронизация с Telegram.
- В панели нет авторизации. Не публиковать её открыто; noindex не является защитой.
- Тесты репозитория ранее проверяли, что curated Netlify build исключает dashboard, leads, api и приватные файлы. Живой Netlify deployment в текущем подключении не подтверждён.

## Учёт и историческая сверка

- CSV ledger до 2 декабря содержит: 2026-12-02 — 11 leads, 9 drafts, 0 sent, 0 replies, 0 contracts, 0 paid jobs, 0 confirmed receipts.
- В предыдущем сообщении в чате для 2 декабря было указано 8 opportunities / 8 drafts. Для финансового учёта источником истины оставлен CSV ledger; старую запись не переписывал.
- За 3 декабря добавляется: 8 screened opportunities, 8 conditional drafts, 0 applications sent, 0 replies, 0 contracts, 0 paid jobs, 0 confirmed receipts.
- Никакие заявки, письма или сообщения заказчикам не отправлялись.

## Безопасные изменения

- Добавлен синтетический пример LQA для туристического UI. Он явно помечен как AI-assisted и не является клиентской работой или доказательством human-only editing.
- Добавлен внутренний checklist для аудиозаписи OpenTrain; голос не записывался.
- Код webhook и production-конфигурация не изменялись, так как безопасное исправление retry без durable idempotency storage невозможно.

# Проверка TextyNaZakaz2026 — 6 декабря 2026

## GitHub

Repository: https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026

- Публичный репозиторий доступен через GitHub connector.
- Последний подтверждённый commit до сегодняшних записей: `becef30c27b2b441eef420afcb77803d9d1e1bed` — “Add low-priority Kwork watchlist item”, создан 5 декабря 2026.
- GitHub Actions run #237 для этого commit завершился `success`: https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/actions/runs/47494464451
- Workflow проверяет синтаксис webhook, тесты, главные страницы и curated Netlify build; CI не доказывает, что публичный сайт или Telegram webhook работает в production.
- Проверены README, ledger.csv, api/webhook.js, package.json и .github/workflows/validate.yml.

## Vercel

- Team slug: `texty-na-zakaz2026`.
- `list_projects`: 0 проектов.
- `list_deployments`: 0 deployments.
- GitHub commit status содержит Vercel success target, но API не возвращает проект или deployment. Не считать это доказательством доступного production-сайта.
- Платный план не подключался, новые проекты не создавались.

## Telegram

- Код `api/webhook.js` читает BOT_TOKEN, ADMIN_CHAT_ID и WEBHOOK_SECRET из переменных окружения; значения секретов не читались и не выводились.
- Живой webhook, /start, callback-кнопки и пересылка тестовой заявки не проверялись.
- В обработчике catch остаётся возврат HTTP 200 даже после ошибки Telegram API. Это может скрыть сбой от Telegram и не вызвать повторную доставку.
- Не менять поведение повторов без постоянного хранилища и идемпотентной обработки update_id: простое изменение статуса ответа может привести к дублированию уведомлений.
- Бот: https://t.me/TextyNaZakaz2026Bot

## Netlify / Production

- В README описана подготовленная сборка Netlify, но в этом запуске live Netlify site и production webhook не проверены.
- До публикации коммерческой страницы проверить условия хостинга, GDPR/data residency, отключённую или защищённую dashboard, постоянное хранилище и корректную обработку Telegram updates.
- Vercel Hobby нельзя использовать для коммерческого production по текущим ограничениям проекта; платный тариф не подключался.

## Публичность и безопасность

- Репозиторий публичный: leads/, черновики и ledger.csv видны всем.
- В новые записи добавлены только публичные ссылки на объявления, агрегированные статусы и синтетические демонстрации.
- Не добавлять сюда частные переписки, непубличные контакты, документы личности, платёжные данные, токены или реальные клиентские данные.
- Изменение видимости репозитория не выполнялось.

## Итог

- Техническая проверка GitHub/CI пройдена для commit 5 декабря.
- Vercel production не подтверждён.
- Telegram live operation не подтверждена.
- Никакие секреты, платные тарифы, домены или финансовые настройки не менялись.

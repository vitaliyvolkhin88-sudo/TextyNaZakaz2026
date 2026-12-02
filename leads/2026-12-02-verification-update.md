# Проверка TextyNaZakaz2026 — 2 декабря 2026

## GitHub

- Репозиторий: https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026
- Ветка: `main`; публичный репозиторий доступен, не archived.
- Сегодня добавлены:
  - `portfolio/ai-agent-task-evaluation-demo.md` — синтетический сценарий оценки AI-агента; никаких реальных внешних аккаунтов/агентов не использовано.
  - `leads/2026-12-02-research.md` — восемь проверенных возможностей.
  - `leads/2026-12-02-outreach-drafts.md` — восемь условных черновиков.
  - `leads/ledger.csv` — строка за 2 декабря.
  - `README.md` — ссылки и статус.
- GitHub Actions runs #174, #175, #176, #177 и #178 завершились `completed / success`.
  - #174: новый synthetic AI-agent demo.
  - #175: ежедневный research report.
  - #176: восемь черновиков.
  - #177: обновлённый CSV ledger.
  - #178: обновлённый README.
- Workflow выполняет `npm test`, проверяет `index.html`, `index-en.html`, `dashboard.html`, собирает curated Netlify site и проверяет, что публичная сборка не содержит dashboard, leads, API и README.
- Последний подтверждённый run: https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/actions/runs/46786549055

## Vercel

- Команда/slug: `texty-na-zakaz2026`.
- На 2 декабря `list_projects` вернул 0 проектов; `list_deployments` вернул 0 развёртываний.
- Production URL и работающий deployment не подтверждены.
- Не создавал платный ресурс и не менял тариф. В README зафиксировано, что Vercel Hobby нельзя использовать для коммерческого production.
- Предыдущий Netlify migration path подготовлен в репозитории, но Netlify connector в текущем наборе инструментов отсутствует; живой Netlify deployment не проверен.

## Telegram

- Публичная ссылка: https://t.me/TextyNaZakaz2026Bot
- Исходник `api/webhook.js` проверен: `BOT_TOKEN`, `ADMIN_CHAT_ID`, `WEBHOOK_SECRET` читаются из environment variables; заголовок Telegram secret token проверяется.
- Живой Telegram API, webhook и пересылка сообщений не проверены: безопасного подключённого Telegram-инструмента и доступа к токену в текущем запуске нет.
- Известная проблема остаётся: `catch` возвращает HTTP 200 даже после ошибки Telegram. Не менять retry-поведение без постоянного хранилища и идемпотентной обработки `update_id`, иначе возможны дубли.
- Токены и другие секреты в репозиторий не добавлялись.

## Панель учёта и публикация

- `dashboard.html` хранит записи в localStorage одного браузера; это не облачная база и не синхронизация с Telegram.
- В dashboard нет авторизации. `noindex` не является защитой доступа. Не публиковать панель открыто.
- Curated Netlify build исключает `dashboard.html`, `dashboard-utils.js`, `leads/`, `api/`, тесты и README; проверка этого правила прошла в run #178.
- Не хранить в панели пароли, коды подтверждения, банковские реквизиты или другие секреты.

## Финансовый учёт

- За 2 декабря: 8 лидов, 8 черновиков, 0 отправленных заявок, 0 ответов, 0 договоров, 0 оплаченных работ и 0 подтверждённых поступлений.
- Цель 300 ₽/день пока не достигнута.

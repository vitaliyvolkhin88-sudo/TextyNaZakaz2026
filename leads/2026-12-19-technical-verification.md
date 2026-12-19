# Техническая проверка GitHub и интеграций — 19 декабря 2026

## GitHub
- Репозиторий: https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026
- Default branch: main
- Main HEAD на момент проверки: 1934758008747352957366c9c085a5f89f04f4d3
- Последний полученный push-run main: #562, conclusion success: https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/actions/runs/50428518944
- Run #562 содержит один job `validate`, завершённый success. Количество тестов в доступном сводном ответе не раскрыто.

## Pull requests
- PR #8: закрыт как устаревший и заменён PR #9; ветка была 12 commits ahead / 8 behind и имела mergeable=false. Не объединён.
- PR #9: новая ветка создана непосредственно от текущего main, compare показывает 8 commits ahead / 0 behind. Содержит fail-closed gate, placeholder-only `.env.example`, регрессионные тесты и README.
- PR #9: https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/pull/9
- GitHub Actions PR run #579 завершился успешно на точном HEAD PR #9 `411df1d0a3e99084e0615aef453dfc15324759ab`; job `validate` и все шаги workflow прошли. Дублирующий push-run #578 ещё выполнялся на момент проверки.

## Telegram
- Проверенный файл main: `api/webhook.js`.
- В main пока нет `ORDER_INTAKE_ENABLED`; если `ADMIN_CHAT_ID` настроен, свободный текст может пересылаться администратору.
- Catch в main возвращает HTTP 200 после ошибок Telegram API.
- PR #9 добавляет `ORDER_INTAKE_ENABLED=false` по умолчанию; включение возможно только при точном значении `true` и наличии `ADMIN_CHAT_ID`.
- PR #9 не решает durable `update_id` idempotency, transactional outbox, безопасные retries и concurrency.
- Issue #1 остаётся открытым: https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/issues/1
- Реальный webhook, токены, значения env и живые сообщения не проверялись и не изменялись.

## Vercel / Netlify
- Vercel team slug `texty-na-zakaz2026` доступен в списке команд.
- `list_projects` и `list_deployments` вернули 0 доступных записей.
- `get_project` по ранее известному project ID вернул 404; `get_deployment` по ID из старого GitHub bot comment также вернул 404.
- GitHub Vercel bot оставил Ready Preview comment для PR #9, но API не подтверждает доступ к проекту/развёртыванию. Preview не равен Production.
- Netlify site не подтверждён и не подключён к доступным инструментам. Публикация не выполнялась.

## Безопасность
- Никакие секреты или значения переменных окружения не читались.
- Никакие Production настройки, платные тарифы, базы данных или Telegram webhook не менялись.
- Публичный репозиторий по-прежнему содержит папку `leads/` и финансовый CSV. Не добавлять туда клиентские персональные данные, частную переписку или платёжные сведения.

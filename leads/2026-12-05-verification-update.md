# Техническая проверка TextyNaZakaz2026 — 5 декабря 2026

## GitHub

Репозиторий: https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026

- Репозиторий публичный, default branch: main.
- Последний подтверждённый commit до документационных обновлений этого запуска: `de835a0258349396a33f6a87c3599a9d11cf8795` — “Sharpen lead magnet bot outreach opening”, 4 декабря 2026.
- Последний доступный GitHub Actions run на момент проверки: [#47288059124](https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/actions/runs/47288059124), completed / success.
- Шаги run #47288059124: Check Telegram webhook syntax, Verify website entry points, Build curated Netlify site, Verify public build excludes private files — все завершились success.
- Успешная сборка Netlify в CI не доказывает, что Netlify site развёрнут или доступен публично.

## Vercel

- Команда: TextyNaZakaz2026, slug `texty-na-zakaz2026`, план Hobby.
- `get_git_deployment_context`: linkedProjects = [].
- `list_projects` по репозиторию: 0 проектов.
- `list_deployments`: 0 deployments.
- `get_deployment(texstnazakaz2026.vercel.app)`: 404 not_found.
- Production URL не подтверждён. Никакой платный план или deployment не создавался.

## Telegram webhook и код

- Файл: [api/webhook.js](https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/blob/main/api/webhook.js).
- Секреты читаются из environment variables: `BOT_TOKEN`, `ADMIN_CHAT_ID`, `WEBHOOK_SECRET`; значения секретов не извлекались и не выводились.
- Проверяется заголовок `x-telegram-bot-api-secret-token`; ограничение текста заявки — 2 500 символов; есть команда /privacy и предупреждение не присылать пароли, коды, документы и платёжные данные.
- Критический незакрытый вопрос: общий `catch` в webhook логирует ошибку Telegram и возвращает HTTP 200. Если Telegram sendMessage завершился ошибкой, обновление может быть потеряно без повторной доставки.
- При этом в обработчике нет постоянного хранилища и дедупликации по `update_id`. Простая замена 200 на 500 может вызвать повторную обработку и дублирование сообщений, если первая отправка фактически прошла, но ответ потерялся.
- Поэтому обработку ошибок в этом запуске не менял. До включения реального webhook требуется постоянное хранилище, идемпотентность, тестирование повторной доставки и проверка privacy/data-retention.

Netlify wrapper: [netlify/functions/telegram-webhook.js](https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/blob/main/netlify/functions/telegram-webhook.js) проверяет HTTP-метод, JSON и лимит тела 256 KB, затем вызывает общий webhook handler.

## Живые проверки

- Публичный Vercel endpoint и Telegram deep link не удалось подтвердить через текущий публичный web-check.
- Учетных данных Telegram Bot API в этом запуске нет; `getWebhookInfo`, `/start`, пересылка заявки и реальное сообщение администратору не проверялись.
- Netlify site ID, deploy URL и live function logs в доступных подключениях не найдены; подтверждён только CI build.
- Панель учёта остаётся локальной и не должна публиковаться без авторизации. Персональные данные клиентов не добавлять в публичный GitHub.

## Безопасные действия в этом запуске

- Добавлены только публичные документы исследования, черновики и синтетический демонстрационный раздел.
- Существующие исходники, секреты, настройки deployment и клиентские данные не менялись.
- Фактически отправленных заявок, ответов, договоров, выполненных оплачиваемых работ и поступлений нет.

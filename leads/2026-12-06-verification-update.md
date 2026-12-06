# Проверка TextyNaZakaz2026 — 6 декабря 2026

## GitHub

Repository: https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026

- Публичный репозиторий доступен через GitHub connector.
- В этот запуск добавлены high-confidence scanner для известных форматов токенов/ключей, шесть тестов сканера, проверка запуска сканера через `npm test`, актуализация статусов Connect и десятый черновик отклика.
- Проверенный кодовый HEAD до последней записи этого отчёта: `7d612fdb832f36af36161006d2817dddd74db05f`.
- GitHub Actions [run #255](https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/actions/runs/47625695574) завершился `success`.
- `npm test`: **45 tests, 45 pass, 0 fail**. Сканер сообщил: no high-confidence credential patterns detected in tracked text files. Значения потенциальных секретов не выводятся.
- Curated Netlify build прошёл; workflow подтвердил наличие главных страниц и исключение `dashboard.html`, `leads/`, `api/` и README из публичной сборки.
- Сканер проверяет ограниченный набор распространённых форматов и только отслеживаемые текстовые файлы до 1 MiB. Он не сканирует Git history, бинарные файлы и не заменяет GitHub secret scanning/push protection. Отсутствие срабатываний не доказывает отсутствие всех секретов.
- Проверены `README.md`, `package.json`, `api/webhook.js`, `netlify/functions/telegram-webhook.js`, `scripts/build-netlify.js`, новые тесты сканера и финансовый журнал.

## Vercel

- Team slug: `texty-na-zakaz2026`, plan: Hobby.
- `list_projects`: 0 проектов.
- `list_deployments`: 0 deployments.
- `get_git_deployment_context`: `linkedProjects` и `originConnections` пусты.
- Прямой запрос старого hostname `texstnazakaz2026.vercel.app` вернул 404 `not_found`. Production не подтверждён.
- Платный план не подключался, новые проекты и домены не создавались.

## Telegram

- Код `api/webhook.js` читает BOT_TOKEN, ADMIN_CHAT_ID и WEBHOOK_SECRET из переменных окружения; значения секретов не читались и не выводились.
- Живой webhook, /start, callback-кнопки и пересылка тестовой заявки не проверялись.
- В обработчике catch остаётся возврат HTTP 200 даже после ошибки Telegram API. Это может скрыть сбой от Telegram и не вызвать повторную доставку.
- Не менять поведение повторов без постоянного хранилища и идемпотентной обработки update_id: простое изменение статуса ответа может привести к дублированию уведомлений.
- Бот: https://t.me/TextyNaZakaz2026Bot

## Netlify / Production

- Netlify site не создан и production deploy не выполнен; в доступных инструментах нет Netlify connector.
- Конфигурация и curated build готовы, но успешный CI не доказывает, что публичный сайт доступен.
- До включения webhook проверить DPA/GDPR и регион исполнения, подключить постоянное хранилище, идемпотентность и корректную обработку ошибок Telegram.
- Dashboard не имеет серверной авторизации и не включена в публичную сборку; не публиковать её отдельно без защиты.

## Публичность и безопасность

- Репозиторий публичный: `leads/`, черновики и `ledger.csv` видны всем.
- Изменение видимости репозитория не выполнялось; это действие владельца.
- В новые записи добавлены только публичные ссылки на объявления, агрегированные статусы и синтетические демонстрации.
- Не добавлять сюда частные переписки, документы личности, платёжные данные, токены или реальные клиентские данные.
- При обнаружении реального секрета отозвать/заменить его и отдельно оценить очистку Git history; не публиковать значение в issue или чате.

## Итог

- GitHub Actions run #255 прошёл; 45/45 тестов успешны, high-confidence scan не нашёл известных форматов ключей в отслеживаемых текстовых файлах.
- Vercel Production не подтверждён: 0 проектов, 0 deployments, старый hostname 404.
- Netlify site и Telegram live operation не подтверждены.
- Никакие секреты, платные тарифы, домены или финансовые настройки не менялись.

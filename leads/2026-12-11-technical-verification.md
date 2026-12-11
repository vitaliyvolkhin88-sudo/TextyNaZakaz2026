# Техническая проверка TextyNaZakaz2026 — 11 декабря 2026

## GitHub

- Репозиторий: https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026
- Ветка по метаданным репозитория: main.
- Последний commit перед сегодняшними изменениями: 4b3c2a21d0717fa7bb0e670233beb72d727fdb92 — «Record current Netlify Free plan constraints».
- Последний workflow run перед сегодняшними изменениями: #48499898217 — completed / success; все шаги job validate завершились success.
- Предыдущий тестовый run #48499714818: 63 tests, 63 pass, 0 fail.
- На момент первоначальной проверки изменения были только в Markdown/CSV; позднее отдельно изменены статическая главная страница и allowlist Netlify-сборки (см. дополнение ниже). Код Telegram webhook, секреты и production-конфигурация не менялись.

## Vercel

API текущего подключённого аккаунта вернул:
- projects: 0;
- deployments: 0.

При этом у последнего GitHub commit присутствует status context «Vercel: success» со ссылкой на старый deployment URL. Это не доказывает, что проект или production deployment сейчас существуют: текущие списки Vercel пусты. Production не подтверждён; платный тариф не подключался.

## Netlify

- В репозитории есть netlify.toml и статическая сборка.
- GitHub Actions ранее успешно выполнял curated Netlify build и проверку allowlist.
- Подключённого Netlify connector в текущем запуске нет; наличие опубликованного сайта и production URL не подтверждено.
- Сайт не выдаётся за работающий публичный сервис.

## Telegram

Проверен исходный файл api/webhook.js:
- читает BOT_TOKEN, ADMIN_CHAT_ID и WEBHOOK_SECRET из окружения;
- проверяет заголовок x-telegram-bot-api-secret-token;
- при ошибке в catch всё ещё возвращает HTTP 200;
- подтверждённого durable storage и защиты от повторного update_id в текущем коде не найдено.

Файл netlify/functions/telegram-webhook.js и тесты проверены на уровне исходного кода. Секретные значения не читались и не выводились. Живой Bot API, webhook, /start и доставка заявки не тестировались, поскольку для этого нужен безопасный доступ к авторизованной конфигурации.

Бот: https://t.me/TextyNaZakaz2026Bot

## Решение по безопасности

Сегодня не менялись webhook, токены, environment variables, платные тарифы, домены или production. Изменения ограничены исследованиями, черновиками, синтетическими образцами и учётом. Не включать приём реальных клиентских заявок через Telegram до исправления обработки ошибок, идемпотентности и живого тестирования.

## Коммерческий статус

- Реально отправлено заявок: 0.
- Получено ответов: 0.
- Договоров: 0.
- Выполненных оплаченных работ: 0.
- Подтверждённых поступлений: 0 ₽ / $0 / €0.


## Post-write verification — 11 December 2026

- Research, drafts, demo pack, README and ledger were committed on main. The last content/ledger commit before this verification note was: https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/commit/113fbe92d4b9ebe63ca9066f058fffc46663713e
- Combined commit status at the time of the check: Vercel = pending. This status is not treated as a successful production deployment.
- Vercel API again returned 0 projects and 0 deployments.
- No GitHub Actions run was returned for the latest documentation/ledger commit. The previous Actions run #48499898217 completed successfully; the preceding full regression run #48499714818 reported 63/63 tests passing.
- No code, secrets, environment variables, domains, paid services or webhook settings were changed.


## Source correction after final vacancy-page inspection

- OpenTrain's official Bilingual Audio Contributor page states **$50 USD per audio contribution/task**, not per label. The research and outreach draft were corrected in commit https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/commit/cfa786037bb76dea45dded269114fe824a1b9241
- The role page lists Germany among 95 eligible countries, requires a natural Russian-influenced English accent, and accepts a smartphone or computer with a working microphone.
- The latest content/draft commit is a documentation change only; no application was sent.


## Babel payout and rights check

- Babel's public homepage currently lists PayPal, Venmo or bank transfer as payout methods: https://dashboard.babel.audio/
- Babel's Terms of Use separately states that Dots is currently used as the Payment Processor. The public Dots coverage map lists Germany with SEPA EUR, PayPal, push-to-card, AirTM, SWIFT and Payoneer, but this does not prove which methods Babel enables for a specific contributor.
- Therefore Germany-specific payout availability is not confirmed until the actual Babel account shows the method or Babel support confirms it.
- Babel Terms grant a worldwide, perpetual, royalty-free, sublicensable and transferable license to User Submissions, including after account termination. This must be reviewed before uploading transcripts, recordings or personal data.


## Final check after vacancy and payout corrections

- Latest research correction commit: https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/commit/acb3ca253362e60db5a6299b58b0a47a6a90551a
- Its combined GitHub status shows Vercel pending; Vercel API still returns 0 projects and 0 deployments.
- No GitHub Actions run was returned for the latest documentation commit. Latest completed Actions run before the documentation updates: #48499898217, success. The previous full npm test run #48499714818 logged 63 tests, 63 pass, 0 fail.
- The latest change only corrected public job activity and Babel payout disclosures; no runtime code or secret values changed.


## Дополнение после проверки портфолио — 11 декабря 2026

- Пакет синтетических примеров `portfolio/2026-12-11-demo-pack.md` добавлен в публичную главную страницу `index.html` и в точный allowlist `scripts/build-netlify.js` (теперь 6 разрешённых файлов).
- Добавлен тест `test/public-portfolio.test.js`, который проверяет наличие файла, ссылку с главной и включение в allowlist.
- GitHub Actions workflow дополнен явной проверкой наличия `dist/portfolio/2026-12-11-demo-pack.md` после сборки.
- Последний коммит с проверкой workflow: https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/commit/548936f4a1bb94019ab60d3500fc30fba9ea3e8f
- GitHub Actions run #48739634384 завершился success: 64 теста, 64 pass, 0 fail. Подтверждены синтаксическая проверка, curated Netlify build, точный allowlist и исключение внутренних файлов. В логах явно проверено наличие `dist/portfolio/2026-12-11-demo-pack.md`.
- Combined status коммита показывает Vercel: success, однако прямые списки Vercel по-прежнему возвращают 0 проектов и 0 deployments. Поэтому status check не считается доказательством существующего Production deployment.
- Создан публичный issue #1: https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/issues/1 — durable idempotency, outbox и безопасная обработка повторных Telegram webhook updates. Runtime-код бота, токены и webhook-настройки не менялись.
- Netlify site не создан; публикация Production не подтверждена.

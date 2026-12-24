# TextyNaZakaz2026

Публичное портфолио и прототип сайта/Telegram-бота для услуг по подготовке текстов. Приём реальных клиентских заявок пока не считается production-ready.

## Конфиденциальность и публичность репозитория

**Важно: этот GitHub-репозиторий имеет публичную видимость.** Все файлы, включая `leads/`, `leads/ledger.csv`, черновики откликов и технические заметки, доступны посетителям GitHub. Исключение из Netlify-сборки скрывает их только от опубликованного сайта, но не от самого GitHub.

Сейчас в журнале используются публичные объявления и синтетические демонстрационные материалы. Не добавляйте сюда имена и контакты реальных клиентов, частные переписки, адреса, документы личности, банковские сведения, пароли, токены или другие конфиденциальные данные. `.gitignore` не удаляет файлы, уже сохранённые в Git.

Для будущего учёта реальных клиентов нужен private-репозиторий или отдельное закрытое хранилище. Изменение видимости этого репозитория не выполнялось: оно требует отдельного решения владельца.

В GitHub Actions добавлена автоматическая проверка отслеживаемых текстовых файлов на несколько высоконадёжных форматов распространённых токенов и ключей. Сканер не выводит значения найденных строк, но не распознаёт все типы секретов и не проверяет историю Git. Это дополнительный барьер, а не замена закрытому хранилищу и GitHub secret scanning/push protection. При подозрении на публикацию секрета его нужно отозвать или заменить; очистка истории выполняется отдельно и только после проверки последствий.

## Что уже добавлено
- Главная страница с услугами и стартовыми ценами.
- Telegram-меню: услуги, цены, инструкция, оформление заявки и отдельное уведомление о данных (/privacy).
- В текущей ветке main пересылка свободного текста может включиться при наличии ADMIN_CHAT_ID; fail-closed safeguard ещё находится в незамёрженном PR #9. Не включать реальный приём заявок до выполнения issue #1 и staging-проверки.
- Проверка обязательной настройки токена бота.
- Входящие заявки ограничены 2500 символами; более длинные сообщения отклоняются до пересылки администратору.
- Команда /privacy и предупреждение перед заказом: какие данные заявки передаются администратору Telegram.
- Портфолио с демонстрационными примерами (они не выдаются за оплаченные клиентские работы).

## Портфолио
- [Landing-page rewrite demo — 24 December 2026](portfolio/2026-12-24-landing-page-rewrite-demo-ru.md) — fictional Russian service-page rewrite with content map and fact-check checklist; not client work.
- [Cosmetics product-copy demo — 24 December 2026](portfolio/2026-12-24-cosmetics-product-copy-demo-en.md) — fictional product data and cosmetic-claims QA; not client work or product testing.
- [SMM publishing operations checklist — 24 December 2026](portfolio/2026-12-24-smm-publishing-ops-checklist-ru.md) — synthetic workflow sample; no live account was accessed.
- [Russian audio QA — 19 December 2026](portfolio/2026-12-19-russian-audio-qa-demo.md) — synthetic format example only; no real audio was assessed.
- [Textile e-commerce product copy — 19 December 2026](portfolio/2026-12-19-textile-product-copy-demo-en.md) — fictional product/specifications, AI-assisted; not client work.
- [SEO product-guide article — 18 December 2026](portfolio/2026-12-18-seo-product-guide-demo-en.md) — fictional, AI-assisted English sample; not client work or a search-ranking case.
- [Blog-to-LinkedIn repurposing — 17 December 2026](portfolio/2026-12-17-linkedin-repurpose-demo.md) — fictional, AI-assisted sample; not client work.
- [Bilingual e-commerce product copy — 17 December 2026](portfolio/2026-12-17-ecommerce-product-copy-demo-en.md) — fictional, AI-assisted EN/RU sample; not client work.
- [Yoga studio content mini-plan — 16 December 2026](portfolio/2026-12-16-yoga-studio-content-demo.md) — fictional, AI-assisted sample; not client work.
- [Educational mini-instruction and editorial QA — 16 December 2026](portfolio/2026-12-16-educational-mini-post-demo.md) — fictional, AI-assisted sample; not client work.
- [Редактура коротких постов и B2B-копирайтинг — 14 декабря 2026](portfolio/2026-12-14-editorial-b2b-demo.md) — синтетические образцы, не клиентская работа.
- [Russian cybersecurity guide sample](portfolio-cybersecurity-guide-demo-ru.md) — AI-assisted educational sample with NCSC source links; not client work.
- [Jiomart / Meesho product-copy demo](portfolio-jiomart-product-copy-demo-en.md) — fictional marketplace listing and fact-check checklist; not client work.
- [Русские примеры текстов](portfolio.md)
- [English writing samples](portfolio-en.md)
- [Russian language quality-review demo](portfolio-ai-language-review-ru.md) — синтетический пример проверки ответов, созданный с AI-помощью; не реальная клиентская разметка.
- [Bilingual product listing demo](portfolio-product-description-demo-en-ru.md) — fictional English/Russian product copy with a fact-check checklist; not client work.
- [Russian Gmail/email AI quality-review demo](portfolio-gmail-ai-evaluation-demo-ru.md) — synthetic business-email review; no personal mailbox data was accessed and this is not client work.
- [App localization QA demo](portfolio-app-localization-qa-demo.md) — synthetic English-to-Russian UI proofreading example; AI-assisted, not paid client work or a human-only translation test.
- [Russian proofreading QA checklist](portfolio-proofreading-qa-checklist-ru.md) — AI-assisted process template, not a human-only proofreading sample or client work.
- [Russian speech evaluation template](portfolio-russian-speech-evaluation-template.md) — synthetic evaluation worksheet; no real audio was recorded or assessed.
- [Marketplace listing demo EN/RU](portfolio-marketplace-listing-demo-en-ru.md) — fictional eBay/Facebook Marketplace listing and fact-check checklist; not a real seller listing or client work.
- [Product data preparation how-to demo](portfolio-product-data-howto-demo-en.md) — synthetic beginner guide for organizing product facts and QA; not client work.
- [Russian audio quality-review demo](portfolio-audio-quality-review-demo-ru.md) — synthetic text-only worksheet; no real audio was recorded or assessed.
- [Instagram Stories & Reels copy kit — 8 December 2026](portfolio/instagram-stories-reels-demo-2026-12-08.md) — synthetic content-planning sample, not client work.
- [Пакет демонстрационных текстов — 11 декабря 2026](portfolio/2026-12-11-demo-pack.md) — synthetic property-ad, lesson-summary, student-channel and product-card samples; not client work.

## Поиск заказов и учёт
- [Международный поиск заказов — 24 декабря 2026](leads/2026-12-24-research.md) — 10 публичных страниц проверено; 10 черновиков подготовлено отдельно; 0 заявок и подтверждённых поступлений.
- [Международный поиск заказов — 21 декабря 2026](leads/2026-12-21-research.md) — 10 публичных страниц проверено, 6 возможностей оставлено для дальнейшей оценки; заявок и подтверждённых поступлений нет.
- [Дополнительная проверка платформ и выплат — 22 декабря 2026](leads/2026-12-22-platform-follow-up.md) — Prolific, Clickworker, Welo Data, DataAnnotation, Alignerr, Upwork и Fiverr; условия, комиссии и ограничения проверены, заявок не отправляли.
- [Международный поиск заказов — 18 декабря 2026](leads/2026-12-18-research.md)
- [Персональные черновики откликов — 18 декабря 2026](leads/2026-12-18-outreach-drafts.md)
- [Проверка GitHub, Vercel и Telegram — 18 декабря 2026](leads/2026-12-18-technical-verification.md)
- [Международный поиск заказов — 17 декабря 2026](leads/2026-12-17-research.md)
- [Персональные черновики откликов — 17 декабря 2026](leads/2026-12-17-outreach-drafts.md)
- [Проверка GitHub, Vercel и Telegram — 17 декабря 2026](leads/2026-12-17-technical-verification.md)
- [Международный поиск заказов — 16 декабря 2026](leads/2026-12-16-research.md)
- [Персональные черновики откликов — 16 декабря 2026](leads/2026-12-16-outreach-drafts.md)
- [Проверка GitHub, Vercel, Netlify и Telegram — 16 декабря 2026](leads/2026-12-16-technical-verification.md)
- [Международный поиск заказов — 14 декабря 2026](leads/2026-12-14-research.md)
- [Черновики откликов — 14 декабря 2026](leads/2026-12-14-outreach-drafts.md)
- [Проверка GitHub, Vercel и Telegram — 14 декабря 2026](leads/2026-12-14-technical-verification.md)

- [Исследование заказов и удалённой работы — 12 декабря 2026](leads/2026-12-12-research.md)
- [Черновики откликов — 12 декабря 2026](leads/2026-12-12-outreach-drafts.md)
- [Проверка GitHub и интеграций — 12 декабря 2026](leads/2026-12-12-verification-update.md)
- [Исследование вакансий и способов заработка — 9 декабря 2026](leads/2026-12-09-research.md)
- [Черновики откликов Seotrust и лендинг — 9 декабря 2026](leads/2026-12-09-outreach-drafts.md)
- [Проверка GitHub, CI, Vercel, Netlify и Telegram — 9 декабря 2026](leads/2026-12-09-verification-update.md)

- [Международный поиск заказов и повторная проверка Connect — 6 декабря 2026](leads/2026-12-06-research.md)
- [Одиннадцать условных черновиков откликов — 6 декабря 2026](leads/2026-12-06-outreach-drafts.md)
- [Проверка GitHub, Vercel, Netlify, Telegram и secret scan — 6 декабря 2026](leads/2026-12-06-verification-update.md)
- [Поиск международных заказов — 1 декабря 2026](leads/2026-12-01-research.md)
- [Семь условных черновиков откликов — 1 декабря 2026](leads/2026-12-01-outreach-drafts.md)
- [Проверка GitHub, Vercel, Telegram и Netlify — 1 декабря 2026](leads/2026-12-01-verification-update.md)
- [Подготовка миграции Netlify и ограничения GDPR/региона — 1 декабря 2026](leads/2026-12-01-netlify-migration.md)
- [Synthetic website localization QA mini-demo](portfolio/website-localization-qa-mini-demo.md)
- [Учёт лидов, заявок и подтверждённых поступлений (CSV)](leads/ledger.csv)

- [Ежедневный поиск международных заказов — 29 ноября 2026](leads/2026-11-29-research.md)
- [Проверка интеграций и рисков площадок — 29 ноября 2026](leads/2026-11-29-verification-update.md)
- [AI platform copywriting demo — FlowDraft (fictional, AI-assisted)](portfolio-ai-platform-copy-demo-en.md)
- [Ежедневный поиск международных заказов — 28 ноября 2026](leads/2026-11-28-research.md)
- [Проверка новых вакансий и интеграций — 28 ноября 2026](leads/2026-11-28-verification-update.md)
- [Ежедневный поиск международных заказов — 27 ноября 2026](leads/2026-11-27-research.md)
- [Уточнение вакансий и интеграций — 27 ноября 2026](leads/2026-11-27-verification-update.md)
- [Ежедневный поиск международных заказов — 26 ноября 2026](leads/2026-11-26-research.md)
- [Ежедневный поиск международных заказов — 25 ноября 2026](leads/2026-11-25-research.md)
- [Ежедневный поиск международных заказов — 24 ноября 2026](leads/2026-11-24-research.md)
- [Ежедневный поиск международных заказов — 23 ноября 2026](leads/2026-11-23-research.md)
- [Ежедневный поиск международных заказов — 22 ноября 2026](leads/2026-11-22-research.md)
- [Ежедневный поиск международных заказов — 21 ноября 2026](leads/2026-11-21-research.md)
- Страница [панели учёта](dashboard.html) отдельно отмечает найденные лиды, подготовленные и отправленные отклики, ответы, согласованные условия, работу, выполненные и оплаченные заказы. Выручка считается только по статусу «Оплачено»; суммы можно записывать отдельно в RUB, USD, EUR и GBP без смешивания валют и без автоматической конвертации. Старые записи без поля currency считаются рублёвыми.
- Панель принимает только ссылки http:// и https://; экспорт CSV защищён от формул электронных таблиц. Логика вынесена в dashboard-utils.js и покрыта тестами, включая раздельные итоги по валютам.
- Чтение и запись localStorage валидируют каждую запись по той же схеме, что и JSON-восстановление; повреждённые записи не перезаписываются, а неизвестные поля не сохраняются.
- Добавлены резервное копирование панели в JSON и восстановление из JSON-файла с проверкой размера, структуры, статусов, валют, ссылок и повторяющихся ID. Восстановление заменяет текущий локальный список только после подтверждения; это не облачная синхронизация.

**Ограничение:** записи панели сохраняются только в локальном хранилище браузера на одном устройстве. Это не общая база, не резервная копия и не синхронизация с Telegram. Не заносите туда пароли, платёжные реквизиты или другие секреты.
**Защита панели:** noindex/nofollow не является авторизацией. В самом dashboard.html нет пароля; до Production нужно включить Vercel Deployment Protection или серверную авторизацию. Не хранить в панели конфиденциальные данные.

## Развёртывание: выбор хостинга без лишних расходов

**Vercel:** Hobby разрешён только для личного/некоммерческого использования. TextyNaZakaz предлагает платные услуги, поэтому не публиковать коммерческий Production на Hobby. Vercel Pro начинается от $20/мес. до налогов и возможного дополнительного usage. См. [правила Hobby](https://vercel.com/docs/plans/hobby) и [Fair Use Guidelines](https://vercel.com/docs/limits/fair-use-guidelines).

**Netlify:** актуальная официальная документация подтверждает, что Free можно использовать для коммерческого проекта. Текущий Free включает 300 кредитов в месяц с жёстким лимитом; автоматическое пополнение недоступно, а сайты при достижении лимита приостанавливаются до следующего цикла. Это сейчас наиболее экономичный кандидат для статической коммерческой страницы. Условия и лимиты могут меняться: [Netlify Pricing](https://www.netlify.com/pricing/) и [официальный ответ о коммерческом использовании Free](https://www.netlify.com/platform/).

Рекомендуемый первый этап — опубликовать только статическую посадочную страницу из curated build:
- Build command: `npm run build:netlify`.
- Publish directory: `dist`.
- Не включать `dashboard.html`, `leads/`, `api/` и другие внутренние файлы.
- Не включать живой Telegram webhook и не принимать персональные данные, пока не подготовлены постоянное хранилище, идемпотентность, корректная обработка ошибок и проверка договорных условий обработки данных.

Netlify site ещё не создан; подключённого Netlify-инструмента сейчас нет. Создание сайта и привязка GitHub требуют входа владельца.

Переменные окружения для Telegram (только после отдельного безопасного production review):
- BOT_TOKEN — токен Telegram-бота от BotFather.
- WEBHOOK_SECRET — случайная секретная строка для проверки заголовка Telegram webhook.
- ADMIN_CHAT_ID — числовой chat ID администратора или ID закрытой группы.

Не вставлять значения переменных в GitHub, README или переписку.

## Текущие ограничения — актуализировано 19 декабря 2026

- **Telegram intake:** текущая ветка `main` не содержит `ORDER_INTAKE_ENABLED`. В `api/webhook.js` catch всё ещё возвращает HTTP 200 после ошибки Telegram API; это может подтвердить update, который фактически не был доставлен администратору. Не считать текущий main безопасным для реальных заказов.
- **Текущий fail-closed proposal:** PR [#8](https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/pull/8) открыт и не объединён, но после новых documentation-only commits в main его ветка разошлась с main; GitHub сейчас возвращает `mergeable=false`. Ветку нужно синхронизировать и повторно протестировать. Его последний известный CI run [#554](https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/actions/runs/50251178629) прошёл 71/71 тестов на прежнем head; после синхронизации с main требуется новый CI. PR #7 закрыт как устаревший и заменён PR #8. Не объединять и не включать Production без отдельного review владельца и проверки хостинга.
- **Остающийся production blocker:** [issue #1](https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/issues/1) остаётся открытым. Нет подтверждённого постоянного хранилища для `update_id`, concurrency-safe idempotency, durable outbox/retry, утверждённого региона/срока хранения и synthetic staging delivery test. Простое изменение catch на non-2xx без дедупликации может вызвать дубли.
- **Vercel:** команда `texty-na-zakaz2026` доступна, но список проектов возвращает 0 записей. По известному ID `get_project` вернул 404, а список deployments с этим ID — 403. GitHub Vercel status check может показывать `success`, но это не доказательство доступного Production. PR #8 ранее имел bot-reported Ready Preview. Vercel Hobby нельзя использовать для коммерческого Production; платный план не покупался.
- **Netlify:** статическая сборка с allowlist тестируется в CI, но подключённый Netlify site не подтверждён. Создание/подключение требует входа владельца.
- **Telegram live check:** публичная ссылка [@TextyNaZakaz2026Bot](https://t.me/TextyNaZakaz2026Bot) существует, но live /start, webhook delivery и admin forwarding в этом запуске не проверялись. Не отправлялись реальные клиентские данные; токены, webhook secrets и env values не читались и не менялись.
- **Dashboard и данные:** панель использует localStorage одного браузера, не является общей базой и не синхронизируется с Telegram. Публичный GitHub содержит папку `leads/`, CSV и старые черновики откликов. Не добавлять сюда клиентские персональные данные, частную переписку, платёжные сведения или секреты; для реальных клиентов требуется закрытое хранилище.
- **Последняя проверка main:** Последний полученный успешный GitHub Actions push run — [#50428388205](https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/actions/runs/50428388205); более ранние runs [#50250932305](https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/actions/runs/50250932305) и [#50199912445](https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/actions/runs/50199912445) также были успешны. Для последующих documentation-only коммитов отдельный run не возвращён. Runtime-код в этом запуске не менялся.

## Проверка 9 декабря 2026

- GitHub Actions [run #296](https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/actions/runs/48254345984) завершился успешно: 54 теста, 54 pass, 0 fail; точный allowlist публичной сборки подтверждён.
- Vercel: команда существует, но `list_projects` и `list_deployments` возвращают 0; GitHub Vercel status check не подтверждает Production, так как deployment ID при прямом запросе вернул 404.
- Netlify site не создан. Netlify Free официально разрешает коммерческое использование в пределах текущего лимита 300 credits/month; при исчерпании сайты приостанавливаются до следующего цикла. Создание требует входа владельца.
- Telegram live webhook не проверен; `catch` в обработчике пока возвращает HTTP 200 после некоторых ошибок. До постоянного хранилища и идемпотентности заявки не включать.
- Подробности: [проверка интеграций 9 декабря](leads/2026-12-09-verification-update.md).

## Локальная структура
- index.html — посадочная страница.
- api/webhook.js — Telegram webhook.
- dashboard-utils.js — проверка ссылок, безопасный экспорт CSV и раздельные итоги по валютам.
- package.json — метаданные проекта.

## Ежедневный поиск — 30 ноября 2026
- [Исследование семи возможностей](leads/2026-11-30-research.md)
- [Шесть подготовленных черновиков откликов](leads/2026-11-30-outreach-drafts.md)
- [Демонстрация редактирования русских рекламных текстов](portfolio-russian-social-ad-editing-demo.md)
- Учёт на 30 ноября: 7 возможностей, 6 черновиков, 0 отправленных заявок, 0 ответов, 0 договоров, 0 оплаченных работ и 0 подтверждённых поступлений.
- GitHub Actions run #120 на HEAD `55521ec6cd42ca29e41f0f45fd200da50bd53b57` завершился успешно: `npm test` и проверка точек входа сайта прошли. GitHub commit status также показывает Vercel `success`, но API-списки проектов и развёртываний пусты, поэтому публичный Production URL не подтверждён. CI не проверяет живой Telegram webhook.
- GitHub commit status содержит Vercel `success`, но доступные Vercel API list_projects/list_deployments вернули 0 записей; публичный production URL не подтверждён.

## Проверка 30 ноября 2026 — актуальное дополнение

- Добавлен `.gitignore` для локальных `.env*`, `.vercel/`, зависимостей, сборок и файлов приватных ключей; добавлен `test/secrets-hygiene.test.js` для базовой проверки распространённых шаблонов секретов и чтения Telegram-настроек из переменных окружения.
- Последний GitHub Actions [run #128](https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/actions/runs/46375641067) на HEAD `3f1707b3a7082cc63d819db509e7e1f162ae7249` прошёл: 24 теста, 24 pass, 0 fail.
- Последняя проверка Vercel: команда найдена, `list_projects` = 0, `list_deployments` = 0, `linkedProjects` = пусто, `originConnections` = пусто. ID из GitHub Vercel check при прямом `get_deployment` вернул 404; этот check не подтверждает Production. Не импортировать коммерческий сайт в Hobby. Варианты: Vercel Pro (от $20/мес.) или миграция на Netlify Free с адаптацией webhook под Netlify Functions.
- `dashboard.html` по-прежнему без авторизации; не публиковать панель без Deployment Protection или серверной защиты.
- Telegram webhook по-прежнему не проверен вживую; catch возвращает HTTP 200 после ошибки. Исправлять retry-поведение только после постоянного хранилища и идемпотентности `update_id`.
- [Проверка интеграций и рисков от 30 ноября](leads/2026-11-30-verification-update.md).
- [Условный черновик отклика на Upwork — Russian localization QA](leads/2026-11-30-upwork-translation-draft.md); не отправлен.
- Учёт на 30 ноября после поздней проверки: 10 возможностей, 8 черновиков, 0 отправленных заявок, 0 ответов, 0 договоров и 0 подтверждённых поступлений.
- Защита dashboard на Vercel: Vercel Authentication может закрыть все deployments проекта, включая Production, но не отдельный URL-путь. Для публичной главной и закрытой панели нужны отдельный проект для dashboard или серверная авторизация маршрута. Это не отменяет ограничения коммерческого использования Hobby: для коммерческого сайта нужен Pro. [Vercel Authentication](https://vercel.com/changelog/protect-production-deployments-for-free-on-every-plan).


## Поздняя проверка 30 ноября 2026
- На русскую главную страницу добавлена ссылка на демонстрационный образец редактирования; отдельно указано, что это не оплаченные клиентские кейсы. Добавлен тест контента страницы: [test/site-content.test.js](test/site-content.test.js).
- GitHub Actions [run #141](https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/actions/runs/46379578640) на актуальном HEAD `2415c4a1468337f73c4711a39dbeb470ceb2a9a6` завершился успешно: Node 24, 27 тестов, 27 pass, 0 fail.
- Vercel API повторно вернул 0 проектов и 0 deployments; `linkedProjects` и `originConnections` пусты. GitHub Vercel check имеет state success, но прямой `get_deployment` и `get_project` вернули 404. Production URL не подтверждён.
- Дополнительная проверка вакансий и интеграций: [late-check 30 November](leads/2026-11-30-late-check.md). Учёт обновлён до 10 условных возможностей и 8 черновиков; заявок и подтверждённых поступлений по-прежнему 0.
- Живой Telegram webhook не проверен; `catch` всё ещё возвращает HTTP 200 при сбое Telegram. Dashboard остаётся без авторизации и хранит записи только в localStorage.


## Важное решение по хостингу — 30 ноября 2026

- Vercel Fair Use Guidelines и Terms of Service ограничивают Hobby личным/некоммерческим использованием. Реклама платных услуг и приём заказов для финансовой выгоды прямо относятся к коммерческому использованию. Не использовать Vercel Hobby для коммерческого Production. Источники: https://vercel.com/docs/limits/fair-use-guidelines#commercial-usage и https://vercel.com/legal/terms.
- Vercel Pro стоит от $20 USD/мес. плюс возможные расходы сверх включённого usage; переход на платный план не выполнять без отдельного подтверждения владельца: https://vercel.com/pricing.
- Netlify официально разрешает коммерческие проекты на Free. Текущий credit-based Free включает 300 credits/month с жёстким лимитом и без автопополнения; production deploy — 15 credits, 10 000 web requests — 2 credits, 1 GB bandwidth — 20 credits, 1 GB-hour functions compute — 10 credits. При исчерпании лимита проект может быть приостановлен. Источники: https://www.netlify.com/blog/introducing-netlify-free-plan/ и https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/credit-based-pricing-plans/.
- Netlify Free поддерживает Serverless Functions и storage, но существующий `api/webhook.js` написан под Vercel request/response API и требует адаптации в Netlify Function. На Free нет password protection; dashboard нужно вынести в отдельный private project (owner-only) либо реализовать серверную авторизацию. Netlify connector не подключён, миграция не выполнена.
- Следующий технический выбор: Netlify Free (без подписки, но с лимитом credits и миграцией) либо Vercel Pro (платно, без переписывания текущей функции). До выбора хостинг не менять и секреты никуда не переносить.

## Netlify Free migration prepared — 1 December 2026

The repository now includes a Netlify-compatible deployment path without publishing the private dashboard or internal lead records.

- `netlify.toml` builds with Node.js 24 and routes `/api/webhook` to the Netlify Function.
- `netlify/functions/telegram-webhook.js` adapts Netlify's event/response format to the existing tested `api/webhook.js` handler. It normalizes header names, rejects unsupported methods, malformed JSON, and request bodies above 256 KiB.
- `scripts/build-netlify.js` copies only an explicit public allowlist into `dist/`: `index.html`, `index-en.html`, the Russian social-ad demonstration, the English AI-platform copy demonstration, and the synthetic Instagram Stories/Reels sample. It deliberately excludes `dashboard.html`, `dashboard-utils.js`, `api/`, `leads/`, tests, and repository notes.
- `npm run build:netlify` creates the curated public directory. `npm test` checks the adapter, build allowlist, and existing webhook/dashboard logic.
- The adapter does not add persistent storage or Telegram update idempotency. The existing webhook still catches Telegram API failures and returns HTTP 200; do not treat this as production-safe order storage.
- The Netlify site has not been created or deployed. The owner must connect the GitHub repository, select the correct site/team, and set `BOT_TOKEN`, `WEBHOOK_SECRET`, and `ADMIN_CHAT_ID` in Netlify's protected environment-variable settings. Never send these values in chat.
- After deployment, set Telegram's webhook to `https://<netlify-domain>/api/webhook` using the same secret token. Verify /start, /privacy, and an actual test request before advertising order intake.
- The private dashboard is intentionally not published by this build. Keep it local until a separate authenticated admin deployment or server-side access control exists.

Netlify's current Free plan is 300 monthly credits with a hard limit; when exhausted, projects pause until the next billing cycle. Check current usage and commercial terms before launch. The project is not yet live, and no hosting account or paid plan was created by this change.


### Дополнительное ограничение Netlify Free — персональные данные

- Netlify публикует, что Free можно использовать для коммерческих проектов, но это не даёт SLA: Free-tier site может быть приостановлен/удалён, а 300 credits/month — жёсткий лимит.
- Netlify Functions по умолчанию исполняются в Ohio (`cmh`). Выбор Frankfurt (`fra`) для Functions доступен только на Pro/Enterprise.
- Telegram webhook обрабатывает имя, username, chat ID и текст заявки. До включения webhook нужно проверить DPA и механизм международной передачи данных по GDPR. Если требуется гарантированная EU data residency, не включать webhook на Netlify Free.
- До отдельной проверки можно использовать Netlify только для статической публичной страницы; webhook оставить выключенным. Панель управления и внутренние лиды в public build не входят.
- Подробности: [Netlify migration / GDPR checklist](leads/2026-12-01-netlify-migration.md).

## Ежедневный поиск — 2 декабря 2026
- [Исследование восьми международных возможностей](leads/2026-12-02-research.md)
- [Восемь персональных черновиков откликов](leads/2026-12-02-outreach-drafts.md)
- [Synthetic AI-agent task evaluation demo](portfolio/ai-agent-task-evaluation-demo.md)
- Учёт на 2 декабря: 8 возможностей, 8 черновиков, 0 отправленных заявок, 0 ответов, 0 договоров, 0 оплаченных работ и 0 подтверждённых поступлений.
- Последний подтверждённый GitHub Actions run на момент проверки до сегодняшних документационных коммитов: [run #173](https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/actions/runs/46603746281), completed / success на commit `bddea63a99b32c657813aabedff9c94282e92f09`. Новые markdown/CSV-коммиты запускают CI повторно; их итог нужно проверить отдельно.
- Vercel team `texty-na-zakaz2026`: `list_projects` = 0, `list_deployments` = 0 на 2 декабря. Production не подтверждён.
- Telegram: исходный код читает токены только из environment variables; живой webhook и пересылка заявок в этом запуске не проверены. Известный catch всё ещё возвращает HTTP 200 после ошибки Telegram; не менять retry-поведение без постоянного хранилища и идемпотентности.
- Панель `dashboard.html` остаётся локальной (localStorage) и без авторизации; не публиковать её открыто. Публичный Netlify build намеренно исключает dashboard, leads и API.
- Не использовать Vercel Hobby для коммерческого production; README описывает ограничения и подготовленный Netlify migration path. Не создавать платный ресурс без отдельного подтверждения.
- [Проверка GitHub, Vercel, Telegram и панели — 2 декабря 2026](leads/2026-12-02-verification-update.md)

## Ежедневный поиск — 3 декабря 2026

- [Исследование восьми возможностей](leads/2026-12-03-research.md)
- [Восемь условных черновиков предложений](leads/2026-12-03-outreach-drafts.md)
- [Синтетическая демонстрация проверки русских UI-строк](portfolio/travel-app-ui-lqa-demo-ru.md)
- [Внутренний checklist аудиозаписи OpenTrain](portfolio/open-train-audio-recording-preflight-ru-en.md)
- [Проверка GitHub, Vercel, Telegram и панели](leads/2026-12-03-verification-update.md)
- Учёт на 3 декабря: 8 возможностей, 8 черновиков, 0 отправленных заявок, 0 ответов, 0 договоров, 0 оплаченных работ и 0 подтверждённых поступлений.
- Важно: список 95 стран в объявлении OpenTrain не равен списку стран выплат; перед записью проверить официальный payout list. Условия Vettedlance по ID, записи интервью, передаче записи потенциальным клиентам и non-circumvention требуют письменного разъяснения. Не передавать ID до этого.
- Веб-проверка и Vercel API на 3 декабря не подтвердили активный Production deployment; GitHub Vercel status success не считается доказательством работающего сайта.
- GitHub Actions [run #47016189580](https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/actions/runs/47016189580) завершился успешно после обновлений 3 декабря: `npm test`, проверка точек входа, сборка curated Netlify и исключение приватных файлов прошли. GitHub Vercel status check = success, но Vercel API всё ещё не находит project/deployment; Production не подтверждён.


## Дополнительная проверка — 3 декабря 2026

- [Утренний follow-up: исправление английской ссылки, проверка интеграций и новые возможности](leads/2026-12-03-morning-follow-up.md)
- Исправлена несуществующая ссылка `/portfolio-en.md` на английской странице: теперь используется локальный `/portfolio-ai-platform-copy-demo-en.md`; образец включён в allowlist Netlify build.
- GitHub Actions [run #201](https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/actions/runs/47056882904) завершился success: 37 тестов, 37 pass, 0 fail; сборка содержит обе языковые страницы и оба демонстрационных образца, исключает dashboard, leads, api и README.
- Дополнительно проверены Prolific AI Training Russian/Germany и YPAI Russian Voice Recording. У YPAI подтверждена регистрация Your Personal AI AS в официальном норвежском реестре, но Contributor Terms §9 дают широкую perpetual/irrevocable лицензию на принятые голосовые данные; не записывать голос до прочтения конкретного consent и осознанного принятия прав.
- Учёт на 3 декабря после дополнительного поиска: 10 возможностей, 8 условных черновиков, 0 отправленных заявок, 0 ответов, 0 договоров, 0 оплаченных работ и 0 подтверждённых поступлений.
- Vercel API по-прежнему возвращает 0 проектов и 0 deployments; Netlify site не создан; Telegram live webhook не проверен. CI success не означает Production deployment.


## Ежедневный поиск — 4 декабря 2026

- [Исследование восьми актуальных возможностей](leads/2026-12-04-research.md)
- [Восемь условных персональных черновиков](leads/2026-12-04-outreach-drafts.md)
- [Демонстрация QA морских фраз EN→RU](portfolio/maritime-phrase-review-demo-2026-12-04.md) — синтетический AI-assisted образец, не клиентская работа и не подтверждение профессиональной морской квалификации.
- [Демонстрация сценария лид-магнит-бота](portfolio/lead-magnet-bot-flow-demo-2026-12-04.md) — вымышленная последовательность сообщений и кнопок, не развернутый бот и не клиентская работа.
- [Проверка GitHub, Vercel, Netlify и Telegram](leads/2026-12-04-verification-update.md)
- Учёт на 4 декабря после follow-up: 10 возможностей (8 исходных + 2 немецкоязычные AI-evaluation роли), 8 условных черновиков, 0 отправленных заявок, 0 ответов, 0 договоров, 0 оплаченных работ и 0 подтверждённых поступлений.
- Vercel team остаётся на Hobby: 0 проектов и 0 deployments. Hobby нельзя использовать для коммерческого Production; платный Pro не включался. Netlify Free разрешает коммерческое использование, но site не создан, а Telegram webhook не включён.
- Живой Telegram webhook не проверен. Не включать приём заявок до подключения постоянного хранилища, идемпотентности update_id, проверки GDPR/региона выполнения и тестовой заявки.


## Ежедневный поиск — 5 декабря 2026

- [Исследование восьми международных и условных возможностей](leads/2026-12-05-research.md)
- [Восемь персональных черновиков — не отправлены](leads/2026-12-05-outreach-drafts.md)
- [Демонстрационный раздел о SMS-фишинге с источниками NCSC](portfolio/cybersecurity-phishing-section-demo-2026-12-05.md) — учебный AI-assisted образец, не клиентская работа и не подтверждение профессиональной квалификации по кибербезопасности.
- [Техническая проверка GitHub, Vercel и Telegram](leads/2026-12-05-verification-update.md)
- Учёт на 5 декабря: 11 возможностей, 8 черновиков, 0 отправленных заявок, 0 ответов, 0 договоров, 0 оплачиваемых работ и 0 подтверждённых поступлений.
- Наиболее практичные варианты: OpenTrain audio $50 за принятую запись (95 стран задания; Германия присутствует и в списке выплат), Prolific Russian AI Training до $18/ч (региональная вакансия Germany, PayPal only, записываемые видеоразговоры), Productive Playhouse $15/ч (C2 Russian, strong English, batch work) и Connect lead-magnet bot (10–25 тыс. ₽ — только оценка Connect AI).
- Дополнительный скрининг добавил CXG English→Russian freelance translator (Remote Germany, $15/ч; требуется сильный английский и желателен переводческий опыт), Turing Russian group-audio (ставка и география не опубликованы) и Sigma AI Russian Data Collection (карточка помечена United States; участие из Германии не подтверждено). Подробности и ограничения — в research-файле.
- Freelance.ru #16379 требует осторожности: безопасная сделка и выплата требуют карты российского банка. Не подходит без такой собственной карты; чужие карты не использовать.
- Две свежие Connect-задачи по разработке простых Telegram-ботов на момент проверки уже закрылись.
- Vercel team Hobby: 0 linked projects и 0 deployments; старый hostname вернул 404 not_found. Production не подтверждён.
- GitHub Actions [run #47288059124](https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/actions/runs/47288059124) завершился success: проверка синтаксиса webhook, проверка website entry points, сборка curated Netlify и исключение приватных файлов прошли.
- Telegram live webhook, /start и пересылка заявки не проверены. В webhook остаётся риск: catch возвращает HTTP 200 после ошибки Telegram; без durable storage и idempotency менять retry-поведение небезопасно.


## Ежедневный поиск — 8 декабря 2026

- [Исследование четырнадцати проверенных возможностей; шесть основных кандидатов и дополнительные резервные варианты](leads/2026-12-08-research.md)
- [Семь персональных черновиков откликов — не отправлены](leads/2026-12-08-outreach-drafts.md)
- [Синтетический пример Instagram Stories/Reels и контент-рубрикатора](portfolio/instagram-stories-reels-demo-2026-12-08.md) — учебный AI-assisted образец, не клиентская работа и не подтверждение опыта графического дизайна.
- [Проверка GitHub, Vercel, Netlify и Telegram](leads/2026-12-08-verification-update.md)
- Учёт на 8 декабря после дополнительных проверок: 14 возможностей, 7 черновиков, 0 отправленных заявок, 0 ответов на наши заявки, 0 договоров, 0 оплачиваемых работ и 0 подтверждённых поступлений.
- Самые практичные варианты: Connect video-publishing assistant (20 000 ₽/месяц и заявленная оплачиваемая пробная неделя 5 000 ₽; 21 размещение ежедневно на семи площадках, Германия/выплаты/доступ нужно подтвердить); Connect assistant stories/content (10 000 ₽, дедлайн 8 декабря, 3 отклика, до 2 ч/день); Connect AI content-maker и landing copywriter (50–90 тыс. ₽ и 40–80 тыс. ₽ — только оценки Connect AI); Upwork Russian linguistic evaluator ($5/ч, высокая конкуренция); OpenTrain audio ($50 за принятую запись, 95 стран задания, payout Germany supported); Prolific Russian AI training (до $18/ч за отдельные задания, запись видео и проверка проживания). Reels scriptwriter отклонён без трёх реальных сценариев и подтверждённых результатов; e-commerce content manager отклонён из-за 1C-Bitrix и низкой расчётной ставки.
- Alignerr Gmail evaluator не включён в shortlist из-за backend-проверки личного почтового ящика; не подключать личный Gmail без изучения точного объёма доступа и осознанного согласия.
- Vercel API на 8 декабря: 0 проектов и 0 deployments. Production не подтверждён; старый hostname не удалось подтвердить. Платный план и новые ресурсы не создавались.
- Netlify site не создан и не опубликован; CI build не означает Production.
- Последний подтверждённый до сегодняшнего коммита GitHub Actions run #262 / [run #47626101446](https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/actions/runs/47626101446) завершился success: 45 тестов, 45 pass, 0 fail; secret-pattern scan, curated Netlify build и исключение приватных файлов прошли.
- Telegram live webhook, /start и пересылка заявки не проверены. В api/webhook.js catch по-прежнему возвращает HTTP 200 после ошибки Telegram API; durable storage и update_id idempotency не подтверждены. Не включать приём реальных заказов до безопасной доработки и живого теста.


- После обновления портфолио и реестра заказов 8 декабря GitHub Actions [run #48009247091](https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/actions/runs/48009247091) завершился success: npm test — 46/46, secret-pattern scan прошёл, пять разрешённых файлов собраны в `dist/`, внутренние `dashboard.html`, `leads/`, `api/` и README исключены.


## Ежедневный международный поиск — 10 декабря 2026

- [Исследование 21 возможностей: Upwork, Connect, Outlier, Turing, OpenTrain, Prolific и дополнительные карточки](leads/2026-12-10-research.md)
- [Четыре персональных черновика и preflight-памятки — не отправлены](leads/2026-12-10-outreach-drafts.md)
- [Synthetic Russian app localization QA demo](portfolio/russian-app-localization-csv-qa-demo-2026-12-10.md) и [пример CSV](portfolio/russian-app-localization-sample-2026-12-10.csv) — вымышленные строки, AI-assisted, не клиентская работа и не human-validated профессиональный перевод.
- [Проверка GitHub, CI, Vercel, Netlify и Telegram](leads/2026-12-10-verification-update.md)
- Учёт на 10 декабря после дополнительного скрининга: 21 возможность проверена, 4 персональных черновика подготовлены, 0 заявок отправлено, 0 ответов, 0 договоров, 0 оплачиваемых работ и 0 подтверждённых поступлений.
- Лучшие кандидаты: Upwork English→Russian app localization ($6–16/ч, Worldwide, 50+ предложений, сильная конкуренция); Connect remote text editor (в объявлении от 76 000 ₽, но работодатель и выплата в Германию не подтверждены); Connect AI trainer/editor (от 70 000 ₽ в тексте объявления, Connect AI оценивает 70–120 тыс. ₽, 3 отклика); OpenTrain audio ($50 за принятую запись, Германия допустима для задания и выплат); HirexLabs Russian Linguistic Expert ($40/ч, Германия в списке, но нужен профессиональный лингвистический опыт); Prolific Russian AI Trainer (до $18/ч за отдельные задания, видео записывается, свободный английский обязателен).
- Connect Substack/YouTube не получил AI-assisted теста: объявление прямо запрещает ИИ при выполнении тестового задания. Hire in Global AI Prompt Evaluation Associate ограничен кандидатами в России и не подходит для работы из Германии.
- GitHub Actions run #306: [48445627634](https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/actions/runs/48445627634) — success; 54 tests, 54 pass, 0 fail; проверка синтаксиса, curated Netlify build, allowlist и исключение внутренних файлов прошли. Предыдущий run #299 также завершился success.
- Vercel team Hobby: 0 projects, 0 deployments, нет linked Git projects. Production не подтверждён; коммерческий сайт не развёртывать на Hobby.
- Telegram live webhook, /start и пересылка заявки не проверены. В api/webhook.js catch всё ещё возвращает HTTP 200 после ошибки Telegram API; durable storage и update_id idempotency не подтверждены. Не включать приём реальных заказов до безопасной доработки и живого теста.


## Дополнение к проверке — 10 декабря 2026

- Дополнительно просмотрены ещё 9 карточек: Outlier Russian Writers, Turing Russian Audio/Voice Trainer, Connect Project Wave PR copywriter, Upwork Russian Translation/Video Editing, Codekeeper Marketing Copywriter, The Keenfolks Copywriter, Connect VK content creator, московский SMM для цветочного магазина и Sigma AI Russian Data Collection. Всего в исследовании за день теперь 19 карточек; требования и причины приоритета/исключения записаны в [исследовании](leads/2026-12-10-research.md).
- Outlier указывает Germany в списке стран и средний ориентир около $30/час по core project work, но ставки зависят от навыков и заданий; требуется опытный русскоязычный автор, а объём работы не гарантирован. Не считать это оффером.
- Добавлен `test/netlify-webhook.test.js`; GitHub Actions run #48499398730 завершился success: 63 tests, 63 pass, 0 fail. Технические детали — в [verification update](leads/2026-12-10-verification-update.md).
- Ни одной заявки по новым объявлениям не отправлено. Подтверждённая выручка остаётся 0 ₽.


- Финальное дополнение к дневному скринингу 10 декабря: проверены ещё две карточки Connect — Threads с публикациями от лица бренда в личном профиле (не рекомендован без отдельного брендового аккаунта) и поиск 50 компаний с холодной email-рассылкой (не рекомендован без проверки законного основания и антиспам-требований). Итого 21 просмотренная возможность; ни одной новой заявки не отправлено. Подробности — в [исследовании](leads/2026-12-10-research.md).


## 2026-12-11 — Daily research and portfolio

- [Research: 10 current opportunities](leads/2026-12-11-research.md)
- [10 personalized outreach drafts](leads/2026-12-11-outreach-drafts.md)
- [Synthetic demo pack: property ads, lesson notes, Telegram post, product card](portfolio/2026-12-11-demo-pack.md)
- [Technical verification](leads/2026-12-11-technical-verification.md)
- No applications were sent; no replies, contracts, paid work or confirmed receipts.
- Vercel API returned 0 projects and 0 deployments. A historical GitHub Vercel status check is not treated as proof of a current production deployment.
- Telegram live delivery remains unverified; webhook error handling and update idempotency need safe remediation before accepting real customer requests.


## Повторная проверка — 11 декабря 2026

- [Дополнительная проверка статусов заказов, Kwork и международных AI-заданий](leads/2026-12-11-follow-up.md): две карточки Connect повторно подтверждены как закрытые, добавлен новый черновик редактору, проверены условия Kwork и права/выплаты Babel.
- Создан публичный GitHub issue [#1 — durable Telegram webhook idempotency and retry handling](https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/issues/1). Production-приём заявок остаётся заблокирован до выбора постоянного хранилища, идемпотентности и staging-теста.
- По последней повторной проверке: 12 возможностей исследовано, 11 черновиков подготовлено, 0 заявок отправлено, 0 ответов, 0 договоров, 0 оплаченных работ и 0 подтверждённых поступлений.


- 11 декабря: новый синтетический пакет примеров подключён к главной странице и allowlist Netlify; добавлен тест ссылки/allowlist и проверка наличия файла в workflow. Последний коммит: [548936f](https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/commit/548936f4a1bb94019ab60d3500fc30fba9ea3e8f). GitHub Actions run для этого коммита пока не подтверждён; предыдущий полный запуск #48499898217 прошёл с 63/63 тестами.
- Telegram production blocker отслеживается в [issue #1](https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/issues/1). Не включать реальный приём заявок до durable idempotency и staging-теста.


## Повторная проверка — 13 декабря 2026

- [Дополнительное исследование девяти карточек](leads/2026-12-13-follow-up.md): OpenTrain AI Data Reviewer has an unclear USD 1,200 per-task/per-label unit; Alignerr Gmail evaluation was excluded because it requires access/activity verification on a personal mailbox and the employer page was not independently confirmed; specialist iGaming roles were not shortlisted; DATAL automation is a contractor pool with no client projects currently open. Two additional Connect roles (Reels scriptwriter and YouTube/Zen SMM) were screened but remain conditional on audience/industry experience.
- Kwork seller eligibility was checked against the current official agreement: seller access is limited to Russian citizens registered as IP or under NPD, subject to other restrictions. The specific RUB 500–1,500 product-card order was rechecked and is now closed; the sample remains a general portfolio asset.
- A new fictional product-card sample was added to the Russian landing page and curated Netlify allowlist. It is explicitly labelled as fictional; no real product claims should be reused without seller verification.
- Code commits: [landing page](https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/commit/8821816a58829e2cbd6f18207852606e5eb4151c), [allowlist](https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/commit/17927f25cea5dd5ccc48683e35e006234831bee7), [portfolio test](https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/commit/00f5ccf1ead5139fbc9d18871aa6a686d0bcab20), [workflow check](https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/commit/54fc3142edc24b6ce38d0e61f5a82dfa6c631433).
- GitHub Actions [run #49083957139](https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/actions/runs/49083957139) passed 66/66 tests, zero failures, and verified exactly seven public files. The credential-pattern scan reported no high-confidence matches in tracked text files; this does not scan all Git history or detect every secret type.
- Vercel team Hobby has no linked projects or deployments. Netlify has no connected management tool in this environment and no published site was confirmed.
- Telegram production blocker remains open in [issue #1](https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/issues/1): durable update-id idempotency and safe retries are not implemented; live delivery remains unverified.
- Total 13 Dec screening count is now 33 distinct cards; seven drafts; zero applications sent, replies, contracts, paid work or confirmed receipts.

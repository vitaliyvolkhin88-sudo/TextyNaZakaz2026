# Техническая проверка TextyNaZakaz2026 — 10 декабря 2026

Проверка выполнена через подключённые GitHub и Vercel-инструменты. Значения секретов не читались и не выводились. Внешние платные ресурсы не создавались.

## GitHub

Репозиторий: https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026

- Репозиторий существует, публичный, default branch: main.
- Последний обнаруженный commit: d175db015e1c33c1b7cff9159ddfbbe81c2c58b0 — документационное уточнение CI, 9 декабря 2026.
- GitHub Actions run #299: https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/actions/runs/48254471031
- Статус: completed / success.
- В журнале run #299: npm test — 54 tests, 54 pass, 0 fail; проверка синтаксиса, entry points, сборка curated Netlify, проверка точного allowlist и исключения внутренних файлов прошли.
- Предыдущий кодовый commit e84fa5da1f75c1804bf4ad16443891300e9a82e7 был проверен run #296: https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/actions/runs/48254345984.
- Текущий запуск добавляет только исследовательские/демонстрационные документы и записи учёта; webhook-код не менялся.

### Конфиденциальность

README подтверждает, что репозиторий public. Следовательно, папки leads/, черновики и ledger.csv видны любому посетителю GitHub. Сегодня добавлены только публичные ссылки на объявления, общие черновики и синтетический образец; частные данные клиентов, документы, пароли, токены и банковские сведения не добавлялись.

Не использовать публичный репозиторий для хранения частной переписки, клиентских контактов, документов личности или финансовых реквизитов. Локальный dashboard хранит записи в браузере и не является защищённой общей базой.

## Vercel

Команда: TextyNaZakaz2026, slug texty-na-zakaz2026.

- План команды: Hobby.
- Проектов в команде: 0.
- Deployments: 0.
- linkedProjects: пусто.
- originConnections: пусто.
- Production deployment не подтверждён.
- Старый hostname texstnazakaz2026.vercel.app через веб-проверку не удалось подтвердить.

Vercel Hobby предназначен для personal/non-commercial use; коммерческий сайт проекта не следует публиковать на Hobby. Никакой платный план не подключался, проект или домен не создавались.

## Netlify

- GitHub Actions успешно собирает curated static build в dist.
- Последний CI подтверждает ровно разрешённый набор публичных файлов и отсутствие dashboard.html, leads/, api/ и README.md в сборке.
- Реальный Netlify site и Production deployment в этом запуске не подтверждены; доступного Netlify-коннектора для просмотра аккаунта не обнаружено.

Успешная сборка CI не означает, что сайт опубликован в интернете.

## Telegram

Проверен текущий исходный файл api/webhook.js.

Подтверждено по коду:
- BOT_TOKEN, WEBHOOK_SECRET и ADMIN_CHAT_ID читаются из environment variables.
- POST-запрос проверяет заголовок x-telegram-bot-api-secret-token.
- Входящий текст ограничен 2500 символами.
- Если ADMIN_CHAT_ID отсутствует, клиенту сообщается, что приём заявок не подключён.
- При ошибке Telegram API catch всё ещё возвращает HTTP 200.
- Постоянное хранилище и идемпотентность по update_id не подтверждены.

Живой webhook, /start, callback-кнопки и пересылка тестовой заявки не проверялись. Токен не использовался и не запрашивался. Не включать реальный приём заказов через бота до разработки durable storage/idempotency и полного живого теста.

## Изменения 10 декабря

- Подготовлены 10 проверенных возможностей, 6 кандидатов оставлены в shortlist/условном shortlist.
- Созданы 4 персональных черновика откликов и preflight-памятки для OpenTrain и Prolific.
- Добавлен синтетический CSV-образец проверки английско-русской локализации.
- Исправлена пропущенная строка финансового журнала за 9 декабря на основании существующих research/draft-файлов: 7 найденных возможностей, 2 черновика, 0 отправок.
- Добавлена запись за 10 декабря: 10 проверенных возможностей, 4 черновика, 0 отправок.
- Никакие заявки, договоры, платежи, тарифы, переменные окружения или внешние интеграции не создавались и не менялись.


## Финальная CI-проверка после добавления документов

- Последний commit с отчётом и индексом: a6ac690a617cdfa2b4074fe23c05d13e7b45d632.
- GitHub Actions run #306: https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/actions/runs/48445627634
- Статус: completed / success.
- npm test: 54 tests, 54 pass, 0 fail.
- Проверка entry points, curated Netlify build, exact public allowlist и исключение внутренних файлов — все шаги success.
- Новый отчёт, CSV-демо и черновики присутствуют в репозитории; секретные значения не добавлялись.


## Дополнительная техническая проверка — 10 декабря 2026

- В GitHub default branch `main` добавлен `test/netlify-webhook.test.js` — девять регрессионных тестов для реального Netlify Function adapter.
- Проверяются GET health response, отклонение неподдерживаемых методов, отсутствующее тело, неверный JSON, тело больше 256 KiB, нормализация регистра заголовка Telegram, неверный secret header, base64 JSON и неполная конфигурация.
- Коммит: https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/commit/7b49289dac5bd3739c9822dd8a29e69133a3ee69
- GitHub Actions run #48499398730: https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/actions/runs/48499398730 — completed / success; 63 tests, 63 pass, 0 fail; все восемь workflow steps завершились success.
- Фактический deployment по-прежнему не подтверждён. Vercel API: 0 проектов и 0 deployments; команда Hobby, linkedProjects пусто. Netlify site не создан и production URL не проверен.
- Важное уточнение по webhook: Netlify redirect `/api/webhook` ведёт на `/.netlify/functions/telegram-webhook`; адаптер уже проверяет методы, JSON, base64 и лимит 256 KiB. Однако он вызывает `api/webhook.js`, где catch по-прежнему поглощает ошибки Telegram и возвращает HTTP 200. Durable storage и update_id idempotency отсутствуют. Поэтому retry-поведение не менялось, а реальный приём заказов не включать.
- Значения BOT_TOKEN, ADMIN_CHAT_ID и WEBHOOK_SECRET не читались и не выводились.


## Финальная проверка после обновления исследования — 10 декабря 2026

- Дневной research-файл приведён к единому итогу: 21 просмотренная карточка, 4 черновика, 0 отправленных заявок и 0 подтверждённой выручки.
- Финальный commit README: https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/commit/9c52bbcf68230e076a12f7c35c361fb75c601cfb
- GitHub Actions run #48499714818: https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/actions/runs/48499714818 — completed / success; 63 tests, 63 pass, 0 fail; все workflow steps success.
- Vercel остаётся без проектов и deployments; Netlify site не создан; Telegram live delivery не проверена.


## Повторная проверка условий Netlify — 10 декабря 2026

Официальные страницы тарифов и документации Netlify перепроверены сегодня:

- Free: $0/месяц, 300 кредитов в месяц, жёсткий лимит без автоматического пополнения; после исчерпания лимита сайты приостанавливаются до следующего расчётного периода.
- Netlify прямо указывает, что Free можно использовать для коммерческого продукта в пределах лимита.
- На Free доступен один Team Owner; для небольшого статического сайта и начального теста этого достаточно, но нужно следить за расходом кредитов и не обещать непрерывную доступность при исчерпании лимита.
- Платные тарифы не подключались. Netlify site не создавался.
- Рекомендация: начать со статического публичного портфолио на Free, оставить webhook выключенным до появления durable storage, проверки GDPR/договоров обработки данных и живого тестирования.

Источники: https://www.netlify.com/pricing/ ; https://www.netlify.com/solutions/web-applications/ ; https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/credit-based-pricing-plans/

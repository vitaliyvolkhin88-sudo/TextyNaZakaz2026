# Дополнительная проверка проекта и вакансий — 30 ноября 2026

## Выполнено в GitHub

- На русской главной странице добавлена отдельная ссылка на демонстрационный пример редактирования рекламного текста.
- Внизу страницы явно указано, что портфолио содержит демонстрационные материалы, а не оплаченные клиентские кейсы.
- Добавлен `test/site-content.test.js`: проверяет Telegram CTA, переход к ценам, ссылку на пример, прозрачную маркировку портфолио и стартовые цены.
- Коммиты:
  - [Обновление index.html](https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/commit/f7c164dd1a3e770a7402b2ca47f108e77bee89e7)
  - [Новые проверки страницы](https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/commit/7c70069c86bd94f163325103d6df3ebd28715bc6)

## CI

Первый запуск с новыми тестами [#137](https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/actions/runs/46379195767) прошёл на кодовом HEAD `7c70069c86bd94f163325103d6df3ebd28715bc6`. Последний запуск [#141](https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/actions/runs/46379578640) на актуальном HEAD `2415c4a1468337f73c4711a39dbeb470ceb2a9a6` также завершился успешно 30 ноября 2026 в 08:11 UTC.

- Node.js 24.22.3.
- `npm test`: 27 тестов, 27 pass, 0 fail, 0 skipped.
- Проверка наличия `index.html`, `index-en.html` и `dashboard.html` прошла.

Это проверка кода и контента в GitHub Actions; она не подтверждает Production URL и не проверяет живой Telegram webhook.

## Состояние интеграций

### GitHub
- Репозиторий `vitaliyvolkhin88-sudo/TextyNaZakaz2026` доступен на ветке `main`.
- Права чтения и записи подтверждены.
- Последний code/content commit с новой проверкой страницы прошёл CI.

### Vercel
- Команда `TextyNaZakaz2026`, slug `texty-na-zakaz2026`, тариф Hobby.
- Участник с ролью OWNER подтверждён.
- `list_projects`: 0 проектов.
- `list_deployments`: 0 развёртываний.
- `get_git_deployment_context`: `linkedProjects=[]`, `originConnections=[]`.
- GitHub check с контекстом Vercel показывает `success`, однако его target ID при прямом `get_deployment` возвращает 404; `get_project` по прежнему slug тоже возвращает 404.
- Следовательно, Vercel check не является подтверждением существующего Production-развёртывания. Новый POST создания проекта не повторялся: прежние попытки давали 403, новых разрешений не появилось.
- Ручной импорт в Vercel Hobby для коммерческого Production не рекомендован и не должен выполняться. Hobby предназначен только для личного/некоммерческого использования. Варианты: Vercel Pro от $20/мес. либо Netlify Free с адаптацией webhook.

### Telegram и панель
- В `api/webhook.js` токен, chat ID администратора и webhook secret читаются из `process.env`; в просмотренном коде секретных значений нет.
- Проверки webhook используют mock Telegram API; это не живой тест с реальным ботом.
- Обработчик по-прежнему возвращает HTTP 200 в `catch` после сбоя Telegram. Не менять retry-поведение до постоянного хранилища и идемпотентной обработки `update_id`, иначе возможны дубли после частичного успеха.
- `dashboard.html` не имеет авторизации; данные сохраняются только в localStorage одного браузера. До публичной публикации нужна отдельная защищённая панель или серверная авторизация.

## Важное решение по хостингу

- Vercel Fair Use Guidelines и Terms of Service ограничивают Hobby личным/некоммерческим использованием. Продвижение платных услуг и приём заказов для финансовой выгоды — коммерческое использование. Не использовать Hobby для Production: https://vercel.com/docs/limits/fair-use-guidelines#commercial-usage и https://vercel.com/legal/terms.
- Vercel Pro начинается от $20 USD/мес. плюс возможные расходы сверх включённого usage; платный переход без отдельного подтверждения не выполнять: https://vercel.com/pricing.
- Netlify Free разрешает коммерческие проекты, но текущий credit-based лимит — 300 credits/month с жёсткой остановкой без автопополнения. Production deploy стоит 15 credits; 10 000 web requests — 2 credits; 1 GB bandwidth — 20 credits; 1 GB-hour Functions compute — 10 credits. При исчерпании лимита сайт может быть приостановлен: https://www.netlify.com/blog/introducing-netlify-free-plan/ и https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/credit-based-pricing-plans/.
- Netlify Free поддерживает Serverless Functions и storage, но текущий `api/webhook.js` нужно адаптировать к Netlify Functions. На Free нет password protection; панель следует вынести в отдельный private project (owner-only) или реализовать серверную авторизацию. Netlify connector не подключён, миграция пока не выполнена.

## Дополнительные возможности заработка

### 1. OpenTrain — Bilingual Expert (German)
Официальная карточка: https://www.opentrain.ai/de/jobs/german-bilingual-expert--cmvw8ii07008708kzbm8889at/

- $30–65 USD/час, контрактная частичная занятость.
- Германия прямо указана в списке из 52 стран.
- Опубликовано 31 октября 2026; карточка доступна на 30 ноября.
- Требуется профессиональный немецкий, а также способность понятно писать объяснения на английском.
- Релевантный опыт в лингвистике, переводе, локализации, редактуре или корректуре полезен; предыдущий опыт AI-training не обязателен.
- Заявка запрашивает CV, LinkedIn, телефон, местонахождение и три скрининговых ответа.
- Подаваться только при реальном профессиональном уровне немецкого. Текущий языковой профиль пользователя не подтверждён; наличие оплачиваемых заданий и недельный объём не гарантированы.

### 2. Negentrix / DWW Akademie — Marketing Course Development Expert (Russian Speaker)
Карточка агрегатора: https://dailyremote.com/remote-job/hidden-position-5723707

- Проектная удалённая работа; в карточке указано, что сотрудничество возможно из разных стран, кроме России и Беларуси.
- Требуются релевантное высшее образование, минимум 3 года практического опыта и реальные проекты/клиенты; русский — свободный. Немецкий назван преимуществом, но не обязательным.
- Задачи: разработка учебных материалов по контент-маркетингу/SMM или web presence/SEO.
- Вознаграждение индивидуальное, публичная ставка не указана.
- Карточка размещена на агрегаторе; текущая официальная страница карьеры работодателя не подтверждает именно эту роль. Считать условным лидом и проверять наличие через официальный сайт работодателя до передачи CV: https://career.dwwakademie.de/.

### 3. DataAnnotation — Russian Specialist: уточнение официальной карточки
https://www.dataannotation.tech/job-board/russian-expert

- Официальная страница указывает до $40/час, удалённый independent-contractor формат и weekly payouts.
- Требуются native/near-native Russian и уверенный письменный английский; диплом на самой карточке не требуется.
- Важное расхождение внутри официального сайта: страница Russian Specialist в job board говорит «No degree required», а общая русскоязычная страница DataAnnotation требует bachelor’s degree. Не тратить время на assessment и не отправлять документы, пока поддержка не подтвердит, какое требование действует для этого конкретного проекта.
- Страновая доступность регистрации и фактический доступ к заданиям не указаны. Проверить доступность регистрации и выплат в фактической стране до assessment.
- «До $40/час» — верхняя ставка карточки, а не гарантия задач, часов или дохода.

### 4. OpenTrain — Bilingual Expert (Russian): повторное подтверждение
https://www.opentrain.ai/jobs/russian-bilingual-expert--cmssqk9j3004l04ihhyhfxbaz/

- $30–65 USD/час, part-time contract.
- Германия есть в официальном списке из 52 стран.
- Требуются профессиональный русский и английский B2+; нужно оценивать аудио и писать объяснения на английском.
- Объявление опубликовано 14 августа 2026. Страница доступна, но фактическую активность набора и наличие оплачиваемых задач следует подтвердить.
- Для подачи запрашиваются CV, LinkedIn, телефон, страна/местонахождение и ответы на скрининговые вопросы.

### Отсечено по сроку
Проект Freelancer для Native Russian & Ukrainian QA Reviewers указывал период 1–28 декабря, но дедлайн подачи был 28 ноября. На 30 ноября не считать его доступным для нового отклика без подтверждения продления.

## Обновлённый учёт на 30 ноября

- Потенциальные возможности: 10 (добавлены две условные роли — OpenTrain German и Negentrix/DWW course development).
- Подготовленные черновики: 8 (добавлен один условный черновик OpenTrain German).
- Отправленные заявки: 0.
- Ответы: 0.
- Договоры: 0.
- Оплаченные работы: 0.
- Подтверждённые поступления: 0 RUB / 0 USD / 0 EUR.

## Следующий шаг

1. Выбрать коммерчески допустимый хостинг: Netlify Free (адаптация функции) или Vercel Pro (платно); до выбора ничего не импортировать и не переносить секреты.
2. До Production отделить/защитить dashboard.
3. Подключить постоянное хранилище и идемпотентность, затем исправить retry-поведение webhook.
4. Из вакансий сначала проверять OpenTrain Russian (если английский действительно B2+) и DataAnnotation (после проверки страны и выплат); OpenTrain German — только при профессиональном немецком. Не отправлять заявки с неподтверждёнными навыками или опытом.


## Проверка Upwork на 30 ноября

- [Russian Proofreader and Book Formatter — $380](https://www.upwork.com/freelance-jobs/apply/Russian-Proofreader-and-Book-Formatter_~022126987871475356541/): опубликован около 4 часов назад, 79 500 слов плюс EPUB 3 и print-ready форматирование. Уже 10–15 предложений и одно интервью; у клиента указано $65 total spent и 1 hire. Не рекомендовать без подтверждённого опыта книжной корректуры и профессиональной EPUB/print-вёрстки; scope велик для быстрого первого заработка.
- [Russian conversion copywriter — $100](https://www.upwork.com/freelance-jobs/apply/Russian-conversion-copywriter-rewrite-key-sales-screens-330-words-fixed-price_~022124538952081844360/): 1 hire, 1 interview, last viewed 4 days ago. Низкая вероятность нового найма; не ставить в приоритет.
- [Native Russian proofreader — $85](https://www.upwork.com/freelance-jobs/apply/Native-Russian-proofreader-for-language-app-interface-48h_~022124162617420161237/): 50+ предложений, 1 hire, клиент не просматривал карточку 2 недели. Практически закрытый лид.
- [Russian Literary Editor paid trial — $25](https://www.upwork.com/freelance-jobs/apply/Russian-Literary-Editor-Needed-for-Digital-Magazine_~022117569232691685477/): платная пробная история, но уже 15–20 предложений, 1 hire, 3 интервью; карточку не просматривали 3 недели. Рассматривать только при наличии реальных литературно-редакторских примеров и подтверждения, что заказ ещё открыт.
- Вывод: новых высоковероятных небольших Upwork-заказов не обнаружено; эти карточки не добавлены к числу квалифицированных лидов в ledger.

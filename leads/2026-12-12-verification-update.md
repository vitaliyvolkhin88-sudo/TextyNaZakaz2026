# Проверка GitHub и интеграций — 12 декабря 2026

## GitHub

Репозиторий: https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026

- Default branch: main.
- Visibility: public.
- Последний проверенный workflow после обновления посадочных страниц: Validate #365.
- Run ID: 48949746408.
- Итог: success.
- В логах npm test: 65 тестов, 65 pass, 0 fail.
- Curated Netlify build: успешно.
- Итоговая публичная сборка: ровно 6 разрешённых файлов.
- Проверка исключения внутренних путей прошла: dashboard.html, leads/, api/ и README.md отсутствуют в dist.

Workflow: https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/actions/runs/48949746408

## Выполненные изменения сегодня

1. Русская главная страница: CTA изменён с «Оставить заявку в Telegram» на «Обсудить задачу в Telegram».
2. Английская главная страница: CTA изменён на “Discuss a project on Telegram”.
3. На обеих страницах добавлено явное пояснение: сообщение — только запрос на обсуждение; заказ подтверждается после согласования объёма, цены и срока.
4. Добавлен тест, проверяющий формулировки обеих страниц и отсутствие прежних CTA, которые могли восприниматься как принятие заказа.
5. GitHub Actions подтвердил сборку и тесты после изменений.

Коммиты:
- https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/commit/579744c1cf5b0a8dfa754c355935a3e8a6243653
- https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/commit/2924d02b726efa98952e6e61e943761ba247aec5
- https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/commit/9d18468afc089c2f9a2baa65c9c7eedf2f50233a

## Vercel

Подключённая команда texty-na-zakaz2026 обнаружена. Тариф Hobby. Список linked projects пуст. Проверка deployment preview по репозиторию вернула: no Vercel project is linked to this repository or commit.

Не создавать коммерческий Production на Hobby. Не создавать проект без необходимости и без корректного коммерческого тарифа.

## Netlify

- netlify.toml присутствует.
- Сборка npm run build:netlify и каталог dist проходят CI.
- В доступных подключениях нет управления Netlify.
- Сайт не создан и Production URL не подтверждён.
- Подключение аккаунта и привязка репозитория требуют входа владельца.

## Telegram

GitHub Issue #1 остаётся открытым:
https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/issues/1

Блокеры:
- нет подтверждённого постоянного хранилища с атомарным уникальным ключом update_id;
- нет durable outbox / безопасной повторной отправки;
- api/webhook.js поглощает некоторые ошибки Telegram API и возвращает HTTP 200;
- изменение только HTTP-кода без идемпотентности может создать дубликаты;
- нет live staging-проверки с отдельным тестовым ботом.

До закрытия Issue #1 и успешной staging-проверки не включать Production intake для реальных клиентских данных.

## Конфиденциальность

Репозиторий публичный. leads/, leads/ledger.csv, черновики откликов и технические заметки доступны посетителям GitHub, даже если исключены из Netlify build.

Не добавлялись реальные клиентские данные, личные документы, банковские сведения, пароли, токены или webhook secrets. Секретные переменные не читались и не выводились. Сканер известных форматов запускается в npm test, но не проверяет всю историю Git и не обнаруживает все возможные секреты.

Перенос внутреннего журнала и клиентских данных в private-репозиторий/закрытое хранилище требует отдельного решения владельца.

## Следующий технический шаг

1. Владелец выбирает и подключает хранилище, регион и срок хранения данных для Telegram Issue #1.
2. Реализовать атомарную идемпотентность и outbox, затем staging-тест с синтетическим сообщением.
3. Владелец подключает Netlify и публикует только curated static build.
4. Проверить публичный URL и не включать приём реальных заявок до завершения Telegram production review.

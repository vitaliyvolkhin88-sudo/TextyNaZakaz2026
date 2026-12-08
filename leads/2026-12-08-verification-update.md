# Проверка TextyNaZakaz2026 — 8 декабря 2026

## GitHub

Repository: https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026

- Репозиторий публичный, доступен через GitHub connector.
- HEAD на начало проверки: f626274f2b42b2c8242ea9cd33b85960626de026 (6 декабря 2026).
- Последний workflow на начало проверки: [run #47626101446](https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/actions/runs/47626101446), completed / success.
- Проверены логи: npm test — 45 tests, 45 pass, 0 fail; secret-pattern scan прошёл; curated Netlify build собран; dashboard, leads и api исключены из публичного dist.
- Изменения этого запуска — только исследовательские Markdown/CSV-файлы и синтетический текстовый образец. Production-код не менялся.
- Новые файлы этого запуска: research, outreach drafts, verification update и Instagram Stories/Reels demo; ledger и README дополнены.
- Никакие заявки не отправлены. В публичные файлы не добавлялись личные переписки, документы, банковские сведения или секреты.

## Vercel

- Team slug: texty-na-zakaz2026.
- list_projects: 0 проектов.
- list_deployments: 0 deployments.
- Старый hostname texstnazakaz2026.vercel.app не удалось подтвердить через прямую проверку.
- Production URL и действующий deployment не подтверждены.
- Тарифы, проекты, домены и финансовые настройки не менялись.

## Netlify

- В репозитории есть подготовленный curated build path, но Netlify site и production deployment не подтверждены.
- Netlify connector в доступном наборе инструментов не обнаружен.
- Успешная GitHub Actions сборка не является доказательством опубликованного сайта.
- Публичная сборка намеренно не включает dashboard.html, leads/, api/ и README.md.

## Telegram

Bot link: https://t.me/TextyNaZakaz2026Bot

- Исходный код api/webhook.js прочитан через GitHub.
- BOT_TOKEN, ADMIN_CHAT_ID и WEBHOOK_SECRET берутся из environment variables; сами значения не читались и не выводились.
- Живой Telegram webhook, /start, callback-кнопки и пересылка тестовой заявки не проверялись: нет безопасного подтверждения живого endpoint и доступа к текущему webhook status без использования секретного токена.
- Код при ошибке внутри catch пишет ошибку в лог, но возвращает HTTP 200. Это может скрыть сбой от Telegram и не вызвать повторную доставку.
- Постоянное хранилище и идемпотентность по update_id в текущем обработчике не подтверждены.
- Не менять retry-поведение вслепую: если пересылка админу прошла, а подтверждение клиенту не прошло, повторная доставка может создать дубликат.
- Приём заявок не считать работающим до живого теста с тестовым аккаунтом и проверки канала администратора.

## Ограничения публичного репозитория

- Репозиторий публичный: leads/, черновики и ledger.csv видны всем.
- В этом запуске записаны только публичные ссылки на объявления, агрегированные статусы и синтетический образец.
- Не добавлять сюда частные переписки, контакты клиентов, ID, документы, банковские реквизиты, токены или другие секреты.
- Скрипт проверки секретов покрывает только известные шаблоны и отслеживаемые текстовые файлы; отсутствие срабатываний не доказывает отсутствие всех возможных секретов.

## Итог

- GitHub и CI на начало запуска были доступны; последний подтверждённый workflow прошёл 45/45 тестов.
- Vercel: 0 проектов и 0 deployments; Production не подтверждён.
- Netlify site не подтверждён.
- Telegram live operation не подтверждена.
- Секреты, платные тарифы, домены и финансовые настройки не менялись.
- Новые CI-проверки будут выполнены после документального коммита.


## Post-commit CI result — 8 December 2026

- Documentation commit: https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/commit/6a98a8e23b95b5d522efaaa1a66e73dcd733ef62
- GitHub Actions [run #47966437585](https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/actions/runs/47966437585) completed successfully.
- npm test: 45 tests, 45 pass, 0 fail.
- Secret-pattern scan passed.
- Curated Netlify build completed and public-build exclusion checks passed.
- No application messages were sent; no paid work or revenue was recorded.

## Дополнительная проверка после обновления портфолио — 8 декабря 2026

- HEAD на момент записи: ddb5344d52fdcafa7e1f79a6fa6d98cf75405382.
- GitHub Actions [run #48008793011](https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/actions/runs/48008793011) completed / success.
- npm test: 46 tests, 46 pass, 0 fail.
- Secret-pattern scan завершился без срабатываний известных высоконадёжных шаблонов в отслеживаемых текстовых файлах; история Git отдельно не сканировалась.
- В curated Netlify allowlist добавлен синтетический portfolio/instagram-stories-reels-demo-2026-12-08.md; главная русская страница ссылается на корректный путь.
- Тест сборки теперь рекурсивно сравнивает вложенные файлы с точным allowlist. Первые промежуточные CI-запуски обнаружили неправильный путь и плоскую проверку каталога; ошибки исправлены, финальный запуск успешен.
- Публичная сборка содержит пять разрешённых файлов; dashboard.html, leads/, api/, тесты и README не попадают в dist/.
- Vercel API: team texty-na-zakaz2026 доступна, но list_projects и list_deployments возвращают 0.
- Netlify site/deployment не подтверждены; доступного Netlify connector нет.
- Telegram live webhook, /start и реальная доставка заявки не проверялись. Не включать реальный сбор заявок до durable storage, idempotency по update_id, проверки правового основания/срока хранения/региона обработки и живого теста.
- Репозиторий остаётся публичным. leads/, черновики и финансовый журнал видны посетителям GitHub; их перенос в закрытое хранилище требует отдельного решения владельца.
- Заявки не отправлялись, платные ресурсы не создавались, секреты не читались и не менялись.

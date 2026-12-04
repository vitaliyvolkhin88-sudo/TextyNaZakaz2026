# Lead-Magnet Telegram Bot — 3-Lesson Flow Demo

**Fictional, AI-assisted demonstration. Not client work, not a deployed bot, and not proof of paid funnel results.** This file demonstrates message copy and button logic only. A real setup depends on the client's bot platform, source materials, consent text and access permissions.

## Fictional course

**Topic:** Build a clearer service offer in three short lessons.

**Audience:** Independent service providers who want to explain what they do in a simple way.

**Goal:** Help a subscriber complete a one-page service-offer worksheet and invite them to request a consultation or ask a question.

## Flow overview

/ start -> Welcome -> [Start lesson 1] [What will I get?]
Lesson 1: Customer and problem -> [Continue to lesson 2] [Repeat lesson 1]
Lesson 2: Result and deliverable -> [Continue to lesson 3] [Back to lesson 1]
Lesson 3: Offer and next step -> [Get worksheet] [Ask a question]
Optional follow-up only with consent

## 1. Welcome message

**Message**

Здравствуйте! Это мини-курс из трёх коротких уроков о том, как понятно описать свою услугу.

За несколько минут вы:
- определите, кому помогает ваша услуга;
- сформулируете конкретный результат;
- соберёте короткое предложение без лишних обещаний.

Вы можете проходить уроки в удобном порядке и возвращаться к предыдущим шагам.

**Buttons**
- Начать урок 1
- Что будет внутри?

**Button logic**
- Начать урок 1 -> send Lesson 1.
- Что будет внутри? -> send a short lesson outline, then show Начать урок 1.

## 2. Lesson 1 — Customer and problem

**Message**

### Урок 1. Кому и с какой задачей вы помогаете?

Не начинайте с длинного списка навыков. Сначала назовите человека или компанию, для которых ваша услуга полезна, и задачу, которую они хотят решить.

Заполните две строки:

1. Мой клиент — …
2. Обычно ему нужно …

Пример для вымышленного сервиса: «Небольшому интернет-магазину нужно быстро подготовить понятные описания новых товаров».

**Buttons**
- Продолжить к уроку 2
- Повторить урок 1

**Button logic**
- Продолжить к уроку 2 -> send Lesson 2.
- Повторить урок 1 -> resend Lesson 1.

## 3. Lesson 2 — Result and deliverable

**Message**

### Урок 2. Какой конкретный результат получит клиент?

Опишите не процесс, а то, что клиент сможет использовать после работы.

Примеры:
- не «занимаюсь текстами», а «подготовлю 5 описаний товаров в согласованной таблице»;
- не «помогаю с Telegram», а «соберу карту сообщений и кнопок для простого бота».

Укажите:
- что именно будет передано;
- в каком формате;
- что входит в одну правку;
- что не входит в стоимость.

**Buttons**
- Продолжить к уроку 3
- Вернуться к уроку 1

## 4. Lesson 3 — Offer and next step

**Message**

### Урок 3. Сформулируйте предложение

Соберите короткий вариант:

«Помогаю [тип клиента] решить [задачу]. Подготовлю [конкретный результат] в формате [формат] за [срок после согласования]. Перед началом фиксируем объём, стоимость и одну правку».

Не обещайте рост продаж, позиции в поиске или другие результаты, которые нельзя гарантировать.

**Buttons**
- Получить worksheet
- Задать вопрос

## 5. Worksheet delivery

**Message**

Ваш чек-лист готов. Перед отправкой предложения проверьте:

- [ ] понятно, кому адресована услуга;
- [ ] назван конкретный результат;
- [ ] объём и формат результата определены;
- [ ] срок начинается после получения всех материалов;
- [ ] стоимость и порядок оплаты согласованы;
- [ ] указано, что не входит в работу.

**Buttons**
- Скачать чек-лист
- Задать вопрос

## 6. Follow-up rules

- Не отправлять рекламные напоминания без понятного согласия пользователя.
- Предусмотреть команду /stop или кнопку отказа от дальнейших сообщений.
- Не запрашивать пароли, банковские данные, коды подтверждения или документы личности через бота.
- До запуска согласовать политику конфиденциальности, срок хранения сообщений и список администраторов, которые увидят ответы.
- Для реального запуска использовать тестовый чат и тестовые материалы; не публиковать бот до проверки всех переходов.

## What must be confirmed before implementation

1. Platform: Telegram Bot API, Manybot, BotHelp, Salebot or another system.
2. Source materials: three lesson files, images, links and any approved claims.
3. Audience, tone of voice and desired final action.
4. Whether the client wants copy and flow only or actual technical setup.
5. Who owns the bot and who grants access.
6. Payment milestones and acceptance criteria.

**Scope note:** this demo covers copy, message sequence and button logic. It does not claim that a bot has been configured, deployed, tested with real users or connected to a CRM.

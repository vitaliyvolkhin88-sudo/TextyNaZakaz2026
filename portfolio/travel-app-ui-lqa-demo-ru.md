# Travel Web App — Russian UI LQA Demonstration

> **Status:** synthetic practice material prepared with AI assistance. It is not client work, a real travel product, a human-only translation test, or evidence of prior employment. Do not submit it as proof of professional LQA experience without independent review and truthful context.

## Purpose

Demonstrate a structured second-pass review of English-source and Russian-draft UI strings. The task is not to translate everything from scratch: approve accurate strings, correct awkward wording, preserve the source meaning, and flag ambiguity.

## Synthetic review table

| ID | English source | Current Russian draft | Decision | Suggested Russian | Reviewer note |
|---|---|---|---|---|---|
| 01 | Mode of travel | Режим путешествия | Correct | Способ поездки | “Режим” sounds mechanical here. Final wording depends on the form context. |
| 02 | Mode of transport | Способ путешествия | Correct | Вид транспорта | This asks for a transport type such as car, train, bus or aircraft, not the broader manner of travelling. |
| 03 | Country of departure | Страна выхода | Correct | Страна отправления | “Страна выхода” is not natural for a travel form. |
| 04 | Please enter your arrival date. | Пожалуйста, введите вашу дату прибытия. | Correct | Укажите дату прибытия. | Shorter and natural for a UI instruction; meaning is preserved. |
| 05 | Do you have any symptoms? | У вас есть какие-нибудь симптомы? | Approve / optional style edit | Есть ли у вас какие-либо симптомы? | Both are understandable. Choose one form consistently across the product. |
| 06 | This information is required by border authorities. | Эта информация требуется пограничными властями. | Correct | Эти сведения требуются пограничными органами. | More neutral administrative wording; do not add legal meaning. |
| 07 | I agree to the privacy policy. | Я согласен с политикой конфиденциальности. | Conditional | Я соглашаюсь с политикой конфиденциальности. | Gender-neutral wording may be preferable for a generic UI; confirm product style and legal review. |
| 08 | Please select your country of residence. | Пожалуйста, выберите страну вашего проживания. | Correct | Выберите страну проживания. | Remove unnecessary words while preserving the instruction. |

## Screening nuance: “mode of travel” vs “mode of transport”

- “Mode of travel” is broader and can refer to the way a person undertakes the journey. Depending on context, a natural Russian option may be “способ поездки”.
- “Mode of transport” is more specifically the transport type or vehicle. In a form with options such as car, train, bus or plane, “вид транспорта” is usually clearer.
- The exact choice depends on the question and the available form options. If the options are not supplied, flag the ambiguity rather than treating the terms as always interchangeable.

## Suggested QA checklist

1. Compare every Russian string with its English source.
2. Preserve numbers, variables, links, placeholders and formatting.
3. Do not alter medical eligibility rules or legal/privacy meaning.
4. Distinguish an actual error from an optional style preference.
5. Keep terminology consistent across all rows.
6. Mark each row Approved or Corrected and give a concise reason.
7. Flag source ambiguity for the product owner; do not invent missing facts.

## Limitations

This sample uses fictional strings and is AI-assisted. It demonstrates a review format only. It does not prove professional medical/legal translation experience, native-speaker status, human-only editing, or experience with a production travel app.

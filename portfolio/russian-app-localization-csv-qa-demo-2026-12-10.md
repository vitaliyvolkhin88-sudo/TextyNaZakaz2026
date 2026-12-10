# Synthetic Russian App Localization QA Demo — 10 December 2026

**Purpose:** show a compact CSV review format for an English-to-Russian language-learning app.

**Important:** this is a fictional, AI-assisted sample. It is not client work, not a certified translation, and not a human-validated professional localization test. A qualified human reviewer must independently verify every row before any client delivery. No customer data or proprietary app strings are used.

## Sample review

| ID | English source | AI draft RU | Suggested RU | QA note |
|---|---|---|---|---|
| 001 | I'm running late. | Я бегу поздно. | Я опаздываю. | The draft is a literal calque. The suggested wording expresses the intended meaning naturally. |
| 002 | Could you give me a hand? | Можешь дать мне руку? | Можешь мне помочь? | Idiom must be localized by meaning, not word-for-word. Informal singular register is assumed. |
| 003 | I used to live here. | Я использовал жить здесь. | Раньше я здесь жил / жила. | The draft is grammatically incorrect. Russian past tense marks gender; app context may need a gender-neutral alternative or variants. |
| 004 | It depends on the weather. | Это зависит от погоды. | Это зависит от погоды. | Acceptable as written; no change needed. |
| 005 | No worries. | Нет забот. | Ничего страшного. | The correct equivalent depends on context; “Не переживай” may fit a reassuring reply. |
| 006 | Take your time. | Возьми своё время. | Не торопись. | Natural Russian imperative; confirm whether the app uses informal or formal address. |
| 007 | I'll get back to you tomorrow. | Я вернусь к тебе завтра. | Я отвечу тебе завтра. | In a conversation about a response, “get back to you” means reply/contact, not physically return. |
| 008 | Can I book a table for two? | Могу ли я забронировать стол для двух? | Можно забронировать столик на двоих? | More natural restaurant phrasing; “на двоих” is idiomatic. |

## Suggested CSV columns

- id
- source_en
- ai_draft_ru
- suggested_ru
- issue_type
- reviewer_note
- context_question
- status

## QA checklist

1. Preserve the source meaning; do not invent information.
2. Check idioms and phrasal verbs by context, not literal word order.
3. Keep the requested tone and level of formality consistent.
4. Flag gender, number, politeness, and context ambiguities rather than silently guessing.
5. Preserve IDs, delimiters, quotation marks, line breaks, and encoding when returning CSV.
6. Check terminology consistency across repeated words and UI actions.
7. Mark unchanged strings as reviewed rather than rewriting them unnecessarily.
8. Keep a separate list of questions for the client when source context is insufficient.

## Example delivery note

“Reviewed the supplied English source and AI-generated Russian draft. Corrected clear language issues, retained acceptable strings, and flagged context-dependent items for confirmation. Original IDs and CSV structure preserved.”

Do not claim the sample is proof of paid translation experience. It is a transparent demonstration of a review workflow only.

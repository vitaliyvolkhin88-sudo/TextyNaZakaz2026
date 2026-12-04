# Maritime App — English-to-Russian Phrase QA Demo

**Synthetic sample, AI-assisted. Not client work, not a paid translation, and not proof of professional maritime expertise.** The examples show a review format only. Any safety-critical or vessel-specific terminology must be confirmed against the product context and by a qualified maritime reviewer.

## Review table

| English source | Candidate Russian | QA decision | Reason / context to confirm |
|---|---|---|---|
| Port side | Левый борт | Correct with context | Correct when referring to the vessel's left side while facing the bow. Do not translate as «порт». |
| Starboard side | Правый борт | Correct with context | Correct paired term for the vessel's right side while facing the bow. |
| Bow | Нос судна | Approve | Natural term for the forward part of a vessel. |
| Stern | Корма судна | Approve | Natural term for the rear part of a vessel. |
| Draft | Осадка судна | Correct if nautical context | In a vessel specification this means draft/draught (осадка), not a text draft (черновик). |
| Mooring line | Швартовный конец | Correct with context | More precise than a generic «верёвка». Depending on UI space, «швартов» may be acceptable. |
| Life jacket | Спасательный жилет | Approve | Standard, understandable safety term. Check the product's official terminology. |
| Navigation lights | Ходовые огни | Context-dependent | Natural for lights required while a vessel is underway; «навигационные огни» may be used in a broader technical context. |
| Keep clear of the propeller | Не приближайтесь к гребному винту | Approve with safety review | Clear warning. Confirm whether the UI is an imperative warning or a general instruction. |
| Board the vessel | Поднимитесь на борт судна | Approve | Natural instruction. Avoid literal «сядьте на судно». |

## Suggested QA columns for a 360-phrase spreadsheet

1. Source phrase.
2. Existing Russian translation.
3. Decision: Approve / Correct / Needs context.
4. Proposed Russian wording.
5. Short reason.
6. Term/glossary key.
7. Context question for the client, if needed.

## Example glossary

| Term | Preferred Russian | Note |
|---|---|---|
| Port side | левый борт | Orientation is toward the bow |
| Starboard side | правый борт | Orientation is toward the bow |
| Bow | нос судна | Vessel part |
| Stern | корма судна | Vessel part |
| Draft / draught | осадка | Nautical measurement |
| Mooring line | швартовный конец | Exact wording depends on context |
| Life jacket | спасательный жилет | Safety equipment |

## Quality-control rules

- Read the full screen or sentence context before deciding; isolated strings can be ambiguous.
- Preserve placeholders, units, numbers, capitalization rules and punctuation conventions required by the app.
- Do not invent a technical equivalent when the context is unclear; mark it as Needs context.
- Keep a glossary and apply it consistently.
- Treat safety instructions as high priority and ask for domain review where wording could affect safe operation.
- Return a change log so the client can see which strings were approved, changed or held for clarification.

**Limit:** this is a demonstration of a review structure, not evidence that the author has professional boating, navigation or shipbuilding experience.

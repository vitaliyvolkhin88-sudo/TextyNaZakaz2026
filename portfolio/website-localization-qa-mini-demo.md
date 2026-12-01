# Website localization QA — synthetic mini sample (English → Russian)

> Demonstration only. All strings below are fictional and AI-assisted. This is not client work, not a paid translation sample, and not proof of human-only proofreading. A qualified human reviewer must independently verify every final line before delivery.

## Review objective

Show a repeatable method for checking meaning, naturalness, terminology, UI length and placeholder integrity. The sample intentionally avoids real health or legal advice. In a real project, health, privacy and consent language must be checked against the approved source and escalated when the intended meaning is unclear.

## Mini review table

| ID | English source | Draft Russian | Suggested Russian | QA note |
|---|---|---|---|---|
| UI-001 | Continue | Продолжать | Продолжить | Standard short button label. |
| UI-002 | We couldn't save your changes. | Мы не смогли сохранить ваши изменения. | Не удалось сохранить изменения. | Shorter system message; meaning preserved. |
| UI-003 | Your session expires in {minutes} minutes. | Ваша сессия истечёт через {minutes} минут. | Сеанс завершится через {minutes} мин. | Placeholder preserved; plural handling should use the product's localization format if available. |
| UI-004 | Delete {item_name}? | Удалить {item_name}? | Удалить {item_name}? | Keep variable exactly; no added punctuation inside the token. |
| UI-005 | No results found. | Результаты не найдены. | Ничего не найдено. | More natural for a search empty state. |
| UI-006 | Your email address is required. | Ваш адрес электронной почты обязателен. | Укажите адрес электронной почты. | Clear action-oriented validation message. |
| UI-007 | The file is larger than {max_size}. | Файл больше, чем {max_size}. | Размер файла превышает {max_size}. | More natural technical wording; placeholder unchanged. |
| UI-008 | Try again | Попробовать снова | Повторить попытку | Standard button label. |
| UI-009 | Changes saved | Изменения были сохранены | Изменения сохранены | Short status message. |
| UI-010 | You can update this setting later. | Вы можете обновить эту настройку позже. | Эту настройку можно изменить позже. | Natural, concise UI wording. |
| UI-011 | We use your answers to improve recommendations. | Мы используем ваши ответы для улучшения рекомендаций. | Мы используем ваши ответы, чтобы улучшать рекомендации. | Meaning retained; verify against the privacy notice and approved product wording. |
| UI-012 | I agree to the Terms of Service. | Я согласен с условиями обслуживания. | Я принимаю Условия использования. | Legal/consent wording: final term must match the product's approved legal glossary. |

## QA checklist

- Compare every Russian string with the English source; do not translate from context-free fragments when meaning is ambiguous.
- Preserve variables exactly: {minutes}, {item_name}, {max_size}.
- Preserve tags, IDs, markup, line breaks, numbers and formatting in the actual source file.
- Check consistent terminology across repeated UI elements.
- Keep buttons short and error messages actionable.
- Do not add product features, warranties, medical claims or legal promises.
- Mark uncertain rows as Needs clarification rather than guessing.
- For real delivery, provide a row ID, status (OK, Minor correction, Major correction, Needs clarification), corrected text and a short reason.

## Limitations

This sample is a synthetic process demonstration created with AI assistance. It is not evidence of paid client experience, it is not a human-only localization test, and it should not be represented as such. A real paid sample must be reviewed independently against the client's complete instructions and source file.

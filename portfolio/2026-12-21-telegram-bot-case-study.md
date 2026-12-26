# Telegram Order-Intake Bot — Technical Demonstration

**Project type:** personal prototype and portfolio demonstration. This is not paid client work and is not represented as a production deployment.

## Scope

A small Node.js webhook handler that connects a Telegram bot to a service menu and a basic order-intake flow. The repository is intended to demonstrate API integration, input handling, configuration hygiene, and test-driven changes.

## Implemented in the current `main` code

- Telegram Bot API integration through a serverless HTTP webhook.
- Environment-based configuration for the bot token, webhook secret, and administrator destination.
- Validation of Telegram's webhook secret header before processing POST updates.
- `/start`, `/menu`, `/services`, `/order`, `/privacy`, and `/help` commands.
- Inline menu callbacks for services, help, order instructions, and privacy information.
- A 2,500-character limit on free-text order messages.
- A privacy notice that explains which Telegram details are forwarded to an administrator when intake is enabled.
- Node.js syntax checks and automated tests in the repository.

## Engineering and privacy decisions

- Credentials are read from environment variables and are not embedded in source files.
- The example uses synthetic test data; no real customer conversations or personal records are included.
- The bot asks customers not to send passwords, one-time codes, identity documents, or payment credentials.
- No payment collection, invoicing, or financial transaction functionality is implemented.

## Known limitations — do not present as production-ready

The current `main` branch is a prototype. It does not yet have durable idempotency for Telegram `update_id`, a persistent delivery/outbox mechanism, or verified retry handling. The current webhook catch path can return HTTP 200 after a Telegram API failure, which may prevent Telegram from retrying a failed notification. The fail-closed intake safeguard is proposed separately in PR #9 and has not been merged into `main`. A live Production deployment and end-to-end Telegram delivery have not been independently verified.

Real customer intake should remain disabled until a persistent storage provider, data region, retention policy, retry/deduplication design, and synthetic staging test are agreed and verified.

## What I can demonstrate

- Reading and validating webhook payloads.
- Structuring a Telegram menu and command flow.
- Separating configuration from code.
- Writing regression tests for message handling and input limits.
- Documenting operational and privacy risks before enabling customer traffic.

**Repository:** [TextyNaZakaz2026](https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026)
**Relevant source:** `api/webhook.js`


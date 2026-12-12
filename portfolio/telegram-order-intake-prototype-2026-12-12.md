# Telegram order-intake prototype — technical portfolio note

**Status:** self-directed prototype; not paid client work; no live production deployment verified.

Repository: https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026

## What the prototype demonstrates

- Node.js serverless webhook that receives Telegram updates.
- Configuration through environment variables: BOT_TOKEN, ADMIN_CHAT_ID and WEBHOOK_SECRET; no real secret values are committed.
- Validation of Telegram's `x-telegram-bot-api-secret-token` header.
- Basic Telegram menu and commands for services, order instructions and privacy information.
- Input-length limit for incoming order text.
- Admin forwarding only when ADMIN_CHAT_ID is configured; otherwise the customer is told that intake is not connected.
- A Netlify adapter that rejects unsupported HTTP methods, malformed JSON and request bodies above its configured size limit.
- A curated static-site build that publishes an explicit allowlist rather than the whole repository.

Relevant files:
- [API webhook](../api/webhook.js)
- [Netlify webhook adapter](../netlify/functions/telegram-webhook.js)
- [Webhook tests](../test/webhook.test.js)
- [Netlify adapter tests](../test/netlify-webhook.test.js)
- [Netlify function tests](../test/netlify-function.test.js)
- [Secret-pattern scanner](../scripts/scan-secrets.js)
- [Validation workflow](../.github/workflows/validate.yml)

## Verification evidence

The latest discovered GitHub Actions run for commit `4ed8bb002cfa79dd7f86e46f0adddca206500d3c` was run #356 and completed successfully:
https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/actions/runs/48739837167

The workflow runs `npm test`, checks website entry points, builds the curated Netlify output, verifies the exact public allowlist and checks that private repository areas are not copied into the static build.

This is repository CI evidence only. It does not prove that a live Telegram webhook, Vercel deployment or Netlify site is operating.

## Known production limitations — disclose these honestly

1. The main API webhook catches Telegram API errors and currently returns HTTP 200. This can prevent Telegram from retrying a failed update.
2. There is no confirmed durable storage or persistent idempotency mechanism keyed by Telegram `update_id`. Blindly changing error responses to 5xx could cause duplicate admin notifications after partial success.
3. No live webhook delivery, admin notification or end-to-end production test has been verified.
4. The connected Vercel account currently returns no projects and no deployments for this project; the named project lookup returns not found.
5. The bot does not have a confirmed durable order database. The README explains that an independent database is not connected.

Therefore this should be described as a **prototype with automated repository tests**, not as a live production bot or a completed client deployment.

## Safe next engineering milestone

Before using this for real customer orders:
- choose and configure a durable store or queue;
- implement atomic update-idempotency and retry/recovery semantics;
- add tests for Telegram API timeouts, partial delivery, duplicate updates and retry behavior;
- verify webhook configuration and a test order in an authorized deployment;
- agree on retention, access controls and privacy notice for any customer data.

Do not place bot tokens, chat IDs, customer messages, identity documents or payment details in this public repository.

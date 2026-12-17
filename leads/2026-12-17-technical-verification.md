# Technical verification — 17 December 2026

Repository: https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026

## GitHub

- Repository metadata lookup succeeded.
- Repository: vitaliyvolkhin88-sudo/TextyNaZakaz2026.
- Visibility: public.
- Default branch: main.
- Archived: false.
- Authenticated GitHub integration reports push/admin permission.
- Latest commit before this run: 72f2858166d39babae57ab28bf9541d8fe89d141 — "Clarify 16 Dec documentation CI status", created 16 Dec 2026.
- GitHub Actions push run #465 completed successfully: https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/actions/runs/49747617312
- Previous push run #464 also completed successfully.
- Workflow checks JavaScript syntax, runs tests and the secret-pattern scan, verifies website entry points, builds the curated Netlify static site, and checks that internal dashboard/leads/api files are excluded from that build.
- The CI result verifies the repository workflow for the commit checked. It does not prove a live Netlify or Vercel deployment.

## Public-repository privacy

- README explicitly warns that all files in this repository, including leads, drafts, and the CSV ledger, are publicly readable on GitHub.
- The new files in this run contain only public job links, generic draft proposals, and fictional AI-assisted portfolio exercises.
- No private client names, direct messages, private contact details, identity documents, bank information, passwords, bot tokens, or environment-variable values were added.
- Do not store real client records or private conversations in this public repository. A private repository or separate access-controlled store is required before real customer data is tracked.

## Vercel

- Authenticated team slug checked: texty-na-zakaz2026.
- Project search for texstnazakaz2026 returned zero projects.
- Project search for TextyNaZakaz2026 returned zero projects.
- Deployment listing for texstnazakaz2026 returned zero deployments.
- Direct project lookup for texstnazakaz2026 returned 404 Project not found.
- No project, deployment, paid resource, or environment variable was created or changed.
- Therefore, the old Vercel URL is not treated as a verified current production deployment.

## Telegram

- Public bot URL: https://t.me/TextyNaZakaz2026Bot
- A live /start, webhook delivery, and admin-forwarding test was not performed. Browser access to the public Telegram URL was unavailable in this run.
- api/webhook.js still returns HTTP 200 in the catch block after an error. Telegram may therefore treat a failed send as acknowledged and not retry it.
- Durable update_id storage and idempotent retry handling are not confirmed.
- No bot token, secret, or production environment value was read, printed, or changed.
- No production webhook code was changed. Changing only the HTTP status without first implementing durable idempotency could create duplicate notifications after Telegram retries.

## Next safe technical steps

1. Add durable storage for update_id and delivery state before changing webhook retry behavior.
2. Add tests for successful forwarding, Telegram API failures, duplicate updates, oversized messages, missing ADMIN_CHAT_ID, and missing secrets.
3. Verify the bot with a controlled test chat and an authorized admin account.
4. Decide on a suitable commercial host. Do not publish a commercial service on Vercel Hobby; the existing repository documentation already notes that Hobby is personal/non-commercial.
5. Keep the public GitHub repository free of client PII and payment information.

No production service, secret, payment setting, or user account was changed.

# Technical verification — 14 December 2026

## GitHub

Repository: https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026

- Latest content and ledger update before this verification note: commit https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/commit/77e265caebfe4c859f64d0a06e1663cae9b10690
- GitHub Actions push run for that content and ledger commit: https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/actions/runs/49192471268 — completed successfully (run #405).
- The workflow runs npm tests, syntax checks, secret-pattern scanning, the curated Netlify build and checks that internal files are excluded from the public build.
- The latest fetched package.json requires Node.js >=20; the workflow uses Node.js 24.
- The repository is public. Do not add real customer names, private messages, personal documents, payment details, passwords, bot tokens or other private data to it.

## Telegram webhook code review

File: https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/blob/main/api/webhook.js

Confirmed from the current source:
- BOT_TOKEN, ADMIN_CHAT_ID and WEBHOOK_SECRET are read from environment variables; no values were retrieved or displayed.
- POST requests require WEBHOOK_SECRET and compare the x-telegram-bot-api-secret-token header.
- Incoming text is limited to 2,500 characters.
- The privacy notice explains what message and Telegram metadata are forwarded to the administrator.
- The catch block logs the error message and still returns HTTP 200. This means Telegram may treat a failed send as successfully delivered and may not retry.
- There is no confirmed durable store or update_id deduplication in the handler. Changing the response to 500 without first adding idempotent storage could cause duplicate notifications when Telegram retries after a partial success.

No code or production settings were changed. The error-handling issue remains open pending a safe persistence/idempotency design.

## Vercel

- Team slug checked: texty-na-zakaz2026.
- Project search returned 0 projects.
- Repository filter returned 0 projects.
- Deployment history returned 0 deployments.
- No production deployment is confirmed in the accessible Vercel account.

The previously known hostname could not be verified through the available public page check. Do not describe the site as live until a real deployment URL and HTTP response are confirmed.

## Telegram live status

- Bot link: https://t.me/TextyNaZakaz2026Bot
- The repository source is available, but no Telegram connector or authorized live bot test was available in this run.
- Live webhook registration, message delivery and administrator forwarding remain unverified.
- Do not retrieve, print or ask the user to paste BOT_TOKEN. Do not change webhook settings without a verified deployment and a safe rollback plan.

## Netlify / public site

- The repository contains a curated Netlify build script and excludes dashboard.html, leads/, api/ and README.md from the public output.
- No Netlify site creation or deployment was performed in this run.
- The new editorial/B2B demo is stored in GitHub portfolio files and is not added to the curated public-site allowlist.

## Changes completed in this run

- Added the 14 Dec research report, ten tailored proposal drafts and one synthetic editorial/B2B portfolio sample. The research log records 47 public cards/pages screened and 10 opportunities retained.
- Appended a ledger row with zero sent applications, replies, contracts, paid work and confirmed receipts; the new row records 47 leads and 10 prepared drafts.
- Updated README links to the new materials. This verification note is documentation-only; it does not modify application code or production settings.
- No secrets were retrieved, copied or displayed.
- No customer messages, applications, invoices, commitments, payment instructions or financial operations were sent.

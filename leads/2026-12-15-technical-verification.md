# Technical verification — 15 December 2026

## GitHub repository

Repository: https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026

- Latest code commit before today's documentation updates: 33929219c3cc3a7150578d45bdbd0434a372b4c9 — "Add Russian-language OpenTrain opportunities and payout caveats".
- Its latest push workflow run: [GitHub Actions run #420](https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/actions/runs/49235479121) — completed successfully.
- Latest documentation/ledger commit at final check: 6d747eec3ab34b034004c3209c626673b01be36f.
- No GitHub Actions workflow run was returned for the latest documentation-only commit at the time of final verification. Do not treat the previous code commit's successful CI as a test of these new Markdown/CSV files.
- The latest commit's GitHub combined status shows a Vercel check as pending. The target deployment could not be retrieved from the Vercel API.
- The repository is public. Do not add private customer names, direct messages, identity documents, bank details, passwords, bot tokens or other private data.

## Vercel

Team slug checked: `texty-na-zakaz2026`.

- Project search by name `texstnazakaz2026`: 0 projects.
- Project search by repository `vitaliyvolkhin88-sudo/TextyNaZakaz2026`: 0 projects.
- `get_project(texstnazakaz2026)`: 404 project not found.
- Recent deployment list: 0 deployments.
- The latest GitHub status check is pending and points to a deployment record that the current Vercel API account cannot retrieve; it is not proof of Production.
- No project, deployment, domain, plan or paid resource was created or changed.

## Telegram webhook source review

File: https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/blob/main/api/webhook.js

Confirmed from the source:
- `BOT_TOKEN`, `ADMIN_CHAT_ID` and `WEBHOOK_SECRET` are read from environment variables; no values were retrieved or displayed.
- POST requests require the `x-telegram-bot-api-secret-token` header to match `WEBHOOK_SECRET`.
- Incoming text is limited to 2,500 characters.
- The privacy notice explains what message and Telegram metadata are forwarded to the administrator.
- The catch block logs the error message and still returns HTTP 200. Telegram may therefore treat a failed send as delivered and not retry.
- No durable store or `update_id` deduplication is confirmed in the handler. Changing the response to 500 without first adding idempotent storage could cause duplicate notifications after partial success.

No Telegram handler or production settings were changed. No live bot message, webhook registration or administrator forwarding test was performed. The public bot link is https://t.me/TextyNaZakaz2026Bot, but a public link does not prove that the webhook is working.

## Netlify / public site

- The repository has a curated Netlify build and CI checks that exclude internal files.
- No connected Netlify management tool or confirmed deployed Netlify site was available in this run.
- A successful CI build is not a live website deployment.

## Changes completed in this run

- Added the 15 Dec international opportunity scan with 10 retained leads and country/payment gates.
- Added 10 tailored outreach drafts; all are explicitly marked as unsent.
- Added two synthetic portfolio samples: short-form publishing workflow and AI-Reels storyboard/prompt plan. Neither claims a finished client video or client account.
- Appended a daily ledger row with 30 screened cards/pages, 10 drafts, 0 sent messages, 0 replies, 0 contracts, 0 paid jobs and 0 confirmed receipts.
- No application code, webhook settings, environment variables, account permissions, production deployments or financial settings were changed.
- No secrets were retrieved, copied or displayed.

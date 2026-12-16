# Technical verification — 16 December 2026

Repository: https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026

## GitHub

- Repository exists and is public: https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026
- Default branch: main.
- Latest commit before this run's documentation update: 0a22823d9ea9d9b53713935bd33395ca5a083a53 — "Finalize 15 Dec technical report with latest ledger commit".
- GitHub Actions push run #433: https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/actions/runs/49489999371 — completed successfully.
- Run #433 steps completed successfully: Telegram webhook syntax check, website entry-point verification, curated Netlify build, exact public build allowlist, and exclusion of private/internal files.
- Previous push run #432 also completed successfully.
- This run added documentation-only commits, ending with README index commit 5a657be56f070b5e233bcaec77cbcd2420037293. No new push workflow run or status check was returned for that latest documentation-only commit; run #433 validates the pre-existing code/workflow, not the new Markdown/CSV files.
- GitHub combined status for the latest 15 Dec commit shows a Vercel context as success, but the linked deployment cannot be independently retrieved from the current Vercel API session.

## Vercel

- The authenticated Vercel team is TextyNaZakaz2026 (texty-na-zakaz2026).
- list_projects returned zero projects for this team; list_deployments returned zero deployments.
- get_project("texstnazakaz2026") returned 404 Project not found.
- get_deployment("TuZGVT9PRAeebDRxzdy14p3SbQjo") returned 404 Deployment not found.
- Therefore, the historical GitHub Vercel success context is not treated as proof of a currently accessible live Production deployment.
- No new Vercel project, deployment, paid resource or environment variable was created or changed.

## Telegram

- Public bot link: https://t.me/TextyNaZakaz2026Bot
- A live Telegram /start, webhook delivery and admin forwarding test could not be completed from the available public browser session. Do not claim live operation is verified.
- api/webhook.js was read from the default branch. It requires BOT_TOKEN and WEBHOOK_SECRET, checks Telegram's secret-token header, and uses ADMIN_CHAT_ID for forwarding.
- The catch block still returns HTTP 200 after an error. Telegram therefore may treat a failed send as acknowledged and not retry it.
- Durable storage and update_id idempotency are not confirmed. Changing the response code without durable idempotency could create duplicate deliveries after retries, so no production code was changed.
- Existing production environment-variable values were not read, printed, changed or exposed.

## Netlify/static site

- The GitHub Actions curated Netlify build passed in run #433.
- The workflow verifies an exact public build allowlist and that internal dashboard.html, leads/ and api/ files are excluded from the static build.
- This verifies build output only; it does not prove that a Netlify site is connected or publicly deployed. No Netlify management connector was available in this run.

## Privacy and data handling

- README confirms the repository is public. New files contain only public job listing links and synthetic portfolio samples.
- No private client names, direct messages, private contact details, identity documents, payment details, passwords, bot tokens or environment-variable values were added.
- No applications, Telegram messages, emails, contracts, invoices or financial actions were sent or created.

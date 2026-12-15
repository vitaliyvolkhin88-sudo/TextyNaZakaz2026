# Technical verification — 15 December 2026

## GitHub repository

Repository: https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026

- Latest code commit before today's documentation updates: 33929219c3cc3a7150578d45bdbd0434a372b4c9 — "Add Russian-language OpenTrain opportunities and payout caveats".
- Its latest push workflow run: [GitHub Actions run #420](https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/actions/runs/49235479121) — completed successfully.
- The latest 15 Dec ledger commit is 9200183a1b5b6ff623f90aa38aa0e13d3237dfd5.
- No GitHub Actions workflow run was returned for that latest documentation/ledger commit at final check. Do not treat the previous code commit's successful CI as a test of today's Markdown/CSV files.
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


## Final recheck — 15 December 2026, 08:36 CET (supersedes interim CI/Vercel status above)

### GitHub and CI

- Current `main` head: `0a22823d9ea9d9b53713935bd33395ca5a083a53` (15 Dec 2026, 01:48:50 UTC).
- GitHub Actions run #432: completed successfully for that exact commit. The job log confirms `npm test`: 67 tests, 67 passed, 0 failed; the curated Netlify build matched the exact 8-file allowlist; checks excluding `dashboard.html`, `leads/`, `api/` and `README.md` from the public build passed.
- GitHub combined status reports a successful Vercel check, but this is not sufficient proof of a currently reachable production site (see Vercel below).
- Repository remains public. `leads/`, outreach drafts and `leads/ledger.csv` are publicly readable on GitHub even though the Netlify allowlist excludes them.
- Repository rulesets endpoint returned an empty list. Direct branch-protection read returned 403 (integration permission denied), so branch protection could not be verified.

### Vercel — unresolved status mismatch

- The Vercel team exists on the Hobby plan; Git deployment context reports `linkedProjects: []`.
- `list_projects` returned 0 projects both by team slug and team ID; `list_deployments` returned 0 deployments.
- `open_deployments` for this repository and current commit reports that no Vercel project is linked.
- GitHub's combined status nevertheless reports a Vercel success check with a deployment dashboard target. Direct `get_deployment` by the target ID and full URL both returned 404.
- Conclusion: the check may be stale or refer to a deployment unavailable to the connected Vercel account. Do not treat it as confirmation that Production is live. Owner should reconnect the intended Git project or verify the actual domain in their Vercel dashboard.

### Telegram and Netlify

- Issue #1 remains open with no comments. It requires an owner decision on persistent storage provider, data region and retention policy before durable idempotency/outbox implementation.
- `api/webhook.js` still catches Telegram send failures and returns HTTP 200; no durable `update_id` deduplication is present. Production customer intake remains blocked.
- No live Telegram delivery test or webhook registration was performed; no environment variable values were read.
- Netlify build is validated by CI, but no Netlify management connection or confirmed live Netlify deployment is available.

### Safety

- No secrets or customer data were retrieved, copied or displayed.
- No application code, webhook settings, environment variables, account permissions, deployment settings or paid services were changed in this recheck.
- The PR also adds a placeholder-only `.env.example`, a README setup note, and a test ensuring the example is not included in the public build.


## Vercel GitHub App follow-up — 15 December 2026, 08:40 CET

A Vercel GitHub App comment on PR #3 supplied new evidence that supersedes the earlier conclusion that no Vercel project is linked:

- The GitHub integration identifies project `texstnazakaz2026` in team `texty-na-zakaz2026`.
- Preview deployment for branch `docs/2026-12-15-prolific-and-status-refresh` moved from Building to **Ready** at 07:40:12 UTC.
- Preview URL reported by Vercel: https://texstnazakaz2026-git-docs-2026-12-15-9888b9-texty-na-zakaz2026.vercel.app
- GitHub PR comment: https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/pull/3#issuecomment-7727469720

The connected Vercel API account still cannot inspect this project: `get_project` and `get_deployment` return 404, and listing deployments by the bot-reported project ID returns 403. The preview URL could not be fetched by the available browser reader. Therefore the GitHub App confirms a Ready preview deployment, but the actual rendered page and the Production alias are not independently verified. Do not equate this preview with a confirmed live Production site.

Before merging changes that might trigger Production, the owner should confirm the Vercel project's build/output settings use the curated public build (the repository's `dist/` allowlist), not an unrestricted repository-root deployment. The GitHub repo itself is public, but the intended website build deliberately excludes `leads/`, `dashboard.html`, `api/` and internal documentation.


## Final PR #3 validation and hosting decision — 15 December 2026, 08:42 CET

- Added `.env.example` with placeholders only for `BOT_TOKEN`, `WEBHOOK_SECRET` and `ADMIN_CHAT_ID`. README now explains that real values belong only in local ignored `.env` or protected host settings.
- Added a test that checks all three placeholders, rejects a Telegram-token-shaped value, and verifies `.env.example` is absent from the curated public file allowlist.
- GitHub Actions PR run #445 for commit `f59d881dab156b64102b883a34d27bc020d5c20f` completed successfully: 68 tests, 68 passed, 0 failed; curated Netlify build passed and the exact 8-file public allowlist was verified.
- Vercel GitHub App reports the PR preview as Ready, but the Vercel API connection cannot inspect the project/deployment and the Production alias is not confirmed.
- The Vercel team is on Hobby. Official Vercel terms restrict Hobby to personal/non-commercial use; TextyNaZakaz is intended to earn money, so do not merge/deploy commercial Production on Hobby. Official terms: https://vercel.com/docs/plans/hobby and https://vercel.com/docs/limits/fair-use-guidelines.
- Netlify Free explicitly allows commercial projects, but has a 300-credit monthly hard limit and pauses sites when exhausted. The safest first deployment is static-only using `npm run build:netlify` and `dist/`; keep Telegram webhook disabled until the EU data-processing and persistent-storage decisions are completed. Sources: https://www.netlify.com/platform/ and https://docs.netlify.com/manage/billing/billing-for-credit-based-plans/credit-based-pricing-plans/.
- PR #3 remains open and unmerged. This avoids triggering a Production deployment while the Vercel plan and output settings are unresolved. No paid plan, host account, DNS or production configuration was changed.

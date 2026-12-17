# Technical verification — 17 December 2026

Repository: https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026

## GitHub

- Repository metadata lookup succeeded.
- Repository: vitaliyvolkhin88-sudo/TextyNaZakaz2026.
- Visibility: public.
- Default branch: main.
- Archived: false.
- Authenticated GitHub integration reports push/admin permission.
- Latest commit after this run's documentation updates: 155c59b902827af2691c6f0119a9f299012ca95e — "Index 17 Dec research and portfolio samples", created 17 Dec 2026.
- The preceding code/docs commit 72f2858166d39babae57ab28bf9541d8fe89d141 has successful GitHub Actions push run #465: https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/actions/runs/49747617312. Previous push run #464 also completed successfully.
- After the README formatting fix, latest commit b670c9ece5a3be75ff450993bdc5d589836a22c0 triggered GitHub Actions push run #483, which completed successfully: https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/actions/runs/49950356807. The latest combined GitHub status also shows a Vercel context as success. However, the Vercel API still returns zero accessible projects/deployments, and direct get_project/get_deployment calls return 404. The success context is therefore recorded as an integration status, not proof of an accessible current Production deployment.
- Workflow checks JavaScript syntax, runs tests and the secret-pattern scan, verifies website entry points, builds the curated Netlify static site, and checks that internal dashboard/leads/api files are excluded from that build.
- Run #465 verifies the workflow for the preceding commit only. It does not prove a live Netlify or Vercel deployment, and it does not validate the latest Markdown/CSV-only updates.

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
- GitHub's combined status for the latest 17 Dec README commit contains a Vercel context marked success, with target URL https://vercel.com/texty-na-zakaz2026/texstnazakaz2026/CYk9AWwkc2ydozdgxzXQ6nLHbmSh. However, direct Vercel get_deployment for that identifier returns 404, and project/deployment listings remain empty.
- Therefore, the GitHub status is not treated as proof of a verified current production deployment.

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


## 17 December follow-up — GitHub safety PR

- Created current-main-based PR #7: https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/pull/7
- The branch adds `ORDER_INTAKE_ENABLED`, default false; only the exact string `true` together with `ADMIN_CHAT_ID` enables forwarding. Disabled `/order` and free-text handling do not forward customer text.
- Added a placeholder-only `.env.example` and regression tests for default-off behaviour and rejection of values such as `TRUE`, `1`, and `yes`.
- GitHub Actions run #524 passed: 69 tests, 69 passed, 0 failed. The high-confidence credential-pattern scan found no matches in tracked text files. The curated Netlify build passed with the exact 8-file public allowlist; this does not scan all Git history or detect every possible secret.
- PR #3, PR #4, PR #5 and PR #6 were closed as superseded without merging. PR #7 is the canonical current-main PR, mergeable and CI-passing, but intentionally unmerged. Main application code and Production have not been changed.
- PR #3 was closed as superseded without merging. Its useful Prolific payout, assessment and eligibility notes were ported into the 17 Dec research file.
- The public repository still exposes the `leads/` and `ledger.csv` files through GitHub even though the curated Netlify build excludes them. Moving internal research to a private repository or changing repository visibility requires an owner decision.
- Vercel API still reports no accessible project or deployment for this project; a GitHub status check is not sufficient proof of Production. Netlify is not connected.
- Telegram issue #1 remains open. The fail-closed PR does not implement durable `update_id` idempotency, an outbox, safe retries, or live delivery verification. Keep intake disabled.

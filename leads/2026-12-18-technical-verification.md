# Technical verification — 18 December 2026

Repository: https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026

## GitHub repository and main branch

- Authenticated GitHub integration can access the repository and reports push/admin permission.
- Repository visibility: public. Default branch: main. Archived: false.
- Latest main commit observed before this documentation update: 3c5c878f3b0f496974290ad97bc6fd8ae957d434 — "Record superseded PR cleanup and Prolific research port" — 17 Dec 2026, 07:49:59 UTC.
- GitHub Actions push runs #517 and #518 for that commit completed successfully.
- The repository's current public README warns that all files in leads/, including the ledger and draft applications, are visible on GitHub. No private customer names, direct messages, identity documents, payment details, passwords, bot tokens, or environment-variable values were added in this run.

## Telegram webhook and open production blocker

- Current main-branch api/webhook.js was fetched and inspected.
- Its catch block still returns HTTP 200 after a Telegram API/send error. This can acknowledge a failed notification and prevent Telegram from retrying it.
- The current main-branch file does not contain the ORDER_INTAKE_ENABLED fail-closed gate.
- GitHub issue #1 remains open: https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/issues/1
- The issue requires durable update_id storage, concurrency-safe idempotency, an outbox/retry design, approved data region and retention policy, and staging acceptance tests.
- PR #7 is the current fail-closed proposal: https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/pull/7
- PR #7 adds ORDER_INTAKE_ENABLED=false by default and requires the exact value true plus ADMIN_CHAT_ID before forwarding free-text requests. It adds regression tests. GitHub Actions run #524 passed 69 tests, 69 passed, 0 failed, plus the tracked-text credential-pattern scan and curated 8-file Netlify build.
- PRs #3–#6 were closed as superseded without merging. PR #7 remains open and unmerged.
- Vercel's GitHub bot posted a Ready Preview for PR #7: https://texstnazakaz2026-git-safety-fail-clos-77a44d-texty-na-zakaz2026.vercel.app
- This is a Preview deployment only, not proof of Production or live Telegram delivery.
- No code, secret, environment variable, webhook setting, paid service, or Production deployment was changed in this run.

## Vercel API visibility

- Authenticated Vercel project search for texstnazakaz2026 returned zero projects under the selected team slug and zero under the current user scope.
- Deployment listing for texstnazakaz2026 returned zero records.
- GitHub's Vercel integration nevertheless posted a Ready Preview for PR #7. This suggests an API/account/team visibility mismatch; it does not justify claiming that no Vercel project exists.
- No Production deployment was verified. No paid plan or resource was created.

## Telegram live check

- Public bot URL: https://t.me/TextyNaZakaz2026Bot
- A live /start, webhook delivery, or admin-forwarding test was not performed. Browser access to the bot and old Vercel webhook URL was unavailable in this run.
- No bot token, webhook secret, ADMIN_CHAT_ID, or other environment value was read, printed, or changed.
- Do not treat the bot as production-ready for real customer data until issue #1 is resolved and PR #7's fail-closed change is reviewed and merged through the owner's normal approval path, followed by staging verification.
- Do not claim customer intake is currently disabled on main: the safety gate is in an unmerged PR, while the current main webhook code still has the old catch behavior.

## Hosting and privacy

- The repository's issue #1 records the unresolved hosting/storage decision. Vercel Hobby terms are not suitable for this commercial service; do not promote a Hobby Preview to Production.
- A static-only Netlify build is tested by CI with an 8-file allowlist, but Netlify is not connected in the current account context.
- A persistent EU-region data store and data-processing/retention design have not been provisioned or approved.
- Keep the public GitHub repository free of client PII, private messages, customer records, bank data, passwords, and tokens. A private repository or access-controlled store is required for real customer records.

## Next safe steps

1. Review PR #7 and decide whether to merge the fail-closed intake gate; do not merge blindly because it changes customer-intake behavior.
2. Resolve issue #1 by selecting an approved persistent store, EU data region, minimal retained fields, and deletion policy.
3. Implement durable update_id deduplication and an outbox/retry policy, then test duplicates, concurrency, 429/5xx, permanent 4xx, and storage failure.
4. Run a synthetic staging test with a dedicated test bot and test administrator chat.
5. Confirm the commercial hosting plan and actual Production deployment before enabling real customer intake.

No production services, account settings, customer data, or secrets were changed.

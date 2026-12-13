# Technical verification — 13 December 2026

## GitHub
- Repository: https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026
- Visibility: public.
- Default branch: main.
- Latest commit found: f8cf60cec309c7d258efbe74127519fae22d7c33 (12 Dec 2026 08:00:55 UTC), message: "Link Dec 12 research, outreach and verification notes".
- Latest GitHub Actions run found: #48949969515, workflow "Validate", completed successfully on that commit.
- No code change was made during this run; only dated research, drafts and synthetic portfolio documents are being added.
- Do not store private client messages, identity documents, payment details or secrets in this public repository.

## Vercel
- Team "TextyNaZakaz2026" exists on Hobby plan.
- Team-linked project search for `texstnazakaz2026`: 0 results.
- Team deployments: 0.
- Personal-account project search: 0 results.
- Personal-account deployments: 0.
- Vercel's repository lookup reports that no project is linked to this repository; no preview deployment is available.
- No project, deployment, environment variable, domain, plan or payment setting was created or changed.

## Telegram webhook code inspection
- Public bot link: https://t.me/TextyNaZakaz2026Bot (the live bot conversation was not testable from this run).
- `api/webhook.js` reads `BOT_TOKEN`, `ADMIN_CHAT_ID` and `WEBHOOK_SECRET` from environment variables.
- The API handler returns HTTP 503 when either `BOT_TOKEN` or `WEBHOOK_SECRET` is missing.
- Vercel environment variables could not be inspected because no Vercel project is linked/visible in the connected account. Do not assume `WEBHOOK_SECRET` is configured just because an earlier run recorded `BOT_TOKEN`.
- The catch block logs a Telegram/API error and returns HTTP 200. This may stop Telegram retries after a failed send.
- Simply changing the error response to 500 is not safe without durable idempotency: a partial success followed by a retry could duplicate admin notifications.
- The code says no separate persistent order database is connected. Live message delivery, webhook secret configuration, retry behaviour and duplicate handling remain unverified.

## Safe next technical work
1. Restore/identify the correct Vercel project linkage before any deployment or environment-variable changes.
2. Verify that `WEBHOOK_SECRET` exists in the actual deployment environment without reading or displaying secret values.
3. Add a durable idempotency store (or a queue with deduplication) before changing retry status behaviour.
4. Test with a non-sensitive test Telegram account and a test admin destination, then verify both customer acknowledgement and admin delivery.
5. Keep private operational logs and real leads out of this public repository.

No secrets were retrieved, copied or displayed. No production settings were modified.


## CI after the 13 Dec documentation updates
- All six documentation/portfolio commits triggered GitHub Actions validation.
- Latest commit: ca26405339ebb61b2c80d3c5cb10ad713ea94ad4.
- Latest run #49053837506 completed successfully: https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/actions/runs/49053837506
- The other five runs for the same set of documentation commits also completed successfully.
- These are repository validation results only; they do not prove a live Vercel deployment or Telegram message delivery.


## Final validation after the last research corrections
- Latest commit: b105a9c72b7894ebd25107a05e44bb5ceef4439f.
- Latest GitHub Actions run #49053964608 completed successfully: https://github.com/vitaliyvolkhin88-sudo/TextyNaZakaz2026/actions/runs/49053964608
- The three latest research/draft correction runs (#49053950567, #49053953494, #49053964608) all completed successfully.


## Code and integration verification — 13 Dec 2026, 08:49 Europe/Berlin
- Current code change commits: 8821816a58829e2cbd6f18207852606e5eb4151c (Russian landing-page link), 17927f25cea5dd5ccc48683e35e006234831bee7 (curated build allowlist), 00f5ccf1ead5139fbc9d18871aa6a686d0bcab20 (portfolio tests), 54fc3142edc24b6ce38d0e61f5a82dfa6c631433 (workflow output check).
- Latest code validation run: #49083957139, success; 66 tests passed, 0 failed. Credential-pattern scan found no high-confidence matches in tracked text files. Exact Netlify build allowlist contains seven files, including the Dec 13 fictional product-card sample; internal dashboard, leads, API source and README remain excluded from the Netlify build.
- Vercel team context: team exists on Hobby; linkedProjects is empty; team deployments query returned zero. No Vercel project or deployment was created or modified.
- Netlify: repository build configuration exists, but no Netlify account/site management connection is available in this environment; publication is not confirmed.
- Telegram: GitHub issue #1 remains open. The API webhook still catches Telegram API errors and acknowledges with HTTP 200; no durable idempotency store or live staging test is present. Do not enable production intake.
- Repository visibility remains public. leads/ and financial records are therefore public GitHub content; do not add customer-identifying data or secrets. No secrets were retrieved or displayed.

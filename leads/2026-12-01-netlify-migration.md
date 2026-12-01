# Netlify migration prepared — 1 December 2026

## What is now in GitHub

- `netlify.toml` configures Node.js 24, `npm run build:netlify`, `dist/` as the publish directory, `netlify/functions` as the function directory, and rewrites `/api/webhook` to `/.netlify/functions/telegram-webhook`.
- `netlify/functions/telegram-webhook.js` adapts Netlify's event/response interface to the existing Vercel-style handler in `api/webhook.js`.
- `scripts/build-netlify.js` copies only the allowlisted public files: `index.html`, `index-en.html`, and `portfolio-russian-social-ad-editing-demo.md`.
- The build deliberately excludes `dashboard.html`, `dashboard-utils.js`, `api/`, `leads/`, tests, and README from the public directory.
- `npm test` includes the adapter and allowlist tests. GitHub Actions now also builds `dist/` and checks that private files are absent.

## Important limits

- This is source preparation only. No Netlify account, site, environment variables, or deployment has been created.
- The current ChatGPT connections expose GitHub and Vercel actions, but no Netlify deployment action. The owner must create/connect the Netlify site in the Netlify UI and verify the team and billing plan.
- Set `BOT_TOKEN`, `WEBHOOK_SECRET`, and `ADMIN_CHAT_ID` only in Netlify's protected environment-variable settings. Never send them in chat or commit them to GitHub.
- After deployment, set Telegram's webhook to `https://<netlify-domain>/api/webhook` using the same secret token. Test /start, /privacy, and a real test order before advertising order intake.

## Netlify Free plan and GDPR considerations

- Netlify's official Free-plan announcement says commercial projects are allowed: https://www.netlify.com/blog/introducing-netlify-free-plan/
- Current credit-based Free plan: 300 credits per month with a hard limit and no automatic recharge. Published rates: 15 credits per production deploy, 20 credits per GB bandwidth, 2 credits per 10,000 web requests, and 10 credits per GB-hour compute. If usage exceeds the Free allowance, sites pause until the next billing cycle. Free has no SLA.
- The current Self-Serve Subscription Agreement does not state a general ban on commercial websites, but Netlify can suspend or remove Free-tier sites and does not provide a service-level commitment on Free.
- Netlify Functions default to Ohio (`cmh`). EU Frankfurt (`fra`) region selection for Functions is available only on Pro/Enterprise: https://docs.netlify.com/build/functions/configuration/
- The Telegram webhook processes names, usernames, chat IDs, and order text. Before enabling it on Netlify Free, the owner must review the DPA and international-transfer safeguards and determine whether US processing is acceptable under GDPR. If strict EU data residency is required, do not enable the webhook on Free; use a host with an appropriate EU-region option or a paid plan that provides it.
- Do not use Netlify Functions, Blobs, Database, or logs to collect or process payment-card data. If online payments are added, use a PCI DSS-compliant hosted payment page from a payment provider.

## Telegram reliability is still a blocker

The existing `api/webhook.js` catches Telegram API errors and returns HTTP 200. Telegram therefore may not retry failed delivery. Do not change this behavior blindly: first add persistent storage and idempotent handling of `update_id`, then test partial-send failures and duplicate updates.

## Next step

The owner needs to create the Netlify site, connect this public GitHub repository, and confirm the account/plan and region/data-processing terms. Do not enter secrets until the deployment URL and data-processing arrangement are verified. No paid plan was selected.

# Go live: nanaimoai.com

Replaces the setup steps in OWNER-ACTIONS.md and LAUNCH-CHECKLIST.md.

## Cloudflare Pages project
- Repo `thinkxdesignmedia/nanaimo-ai-website`, production branch `master`
- Framework preset Astro, build command `npm run build`, output folder `dist`
- `wrangler.toml` was removed on purpose. With it in the repo, Cloudflare locks the matching settings in the dashboard.

## Variables (Settings > Variables and Secrets, then redeploy)
| Name | Needed | What it is |
|---|---|---|
| `RESEND_API_KEY` | yes | secret |
| `NOTIFY_EMAIL` | yes | inbox that receives audit requests |
| `FROM_EMAIL` | yes | sender, on a domain verified in Resend |
| `NOTIFY_BCC_EMAIL` | no | second inbox, hidden copy |
| `PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` | no | spam check, works only when both are set |
| `PUBLIC_GA_ID` | no | Google Analytics, starts with G- |

Optional: KV binding `SUBMISSIONS_KV` keeps a 90-day backup of each request.

## Domain
Add nanaimoai.com to the same Cloudflare account, switch the nameservers at GoDaddy, then add it under the project's Custom domains.

## Phone, email, operator
Set them in `src/config.ts`. Empty values are hidden everywhere.

## Held back from launch
- `src/pages/case-studies/_dispatch-automation.astro`: an invented example written as a real client story. Files that start with `_` are not published.
- Prices on the pricing and FAQ pages are the owner's to confirm.

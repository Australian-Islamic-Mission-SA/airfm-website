# Deploys and previews

- **Status:** LIVE on the `workers.dev` address. Custom domain `airfm.com.au` is **PLANNED** (waiting for the director to agree to move DNS).
- **Audience:** ICT person
- **Last checked:** 2026-12-05

Full technical detail: `docs/environments.md`. This page is the how-to.

## How the site is published
The site is plain files in `public/`. A Cloudflare Worker with static assets serves them. Cloudflare builds from GitHub (repo `Australian-Islamic-Mission-SA/airfm-website`).

| What | Where |
|---|---|
| Live (proof of concept) | `airfm-website.connor-mulholland.workers.dev` |
| Previews of other branches | `<id>-airfm-website.connor-mulholland.workers.dev` |
| Final address (not live yet) | `airfm.com.au` and `www.airfm.com.au` |

Everything except the final addresses is hidden from search engines automatically.

## Everyday steps
1. Make a change on a branch (never edit `main` directly).
2. Open a pull request. Cloudflare posts a preview link. Check it.
3. Merge into `main`. Cloudflare builds and deploys on its own.
4. Check the live address.

**Roll back:** in the Cloudflare dashboard open Workers & Pages → `airfm-website` → Deployments and roll back to an earlier version, or revert the merge on GitHub.

**Preview on your own computer:** `npm install`, then `npm run dev`.

## Known gotchas
- Deploy command is `npx wrangler deploy`. Preview builds need the `previews` block in `wrangler.jsonc`; do not remove it.
- Cloudflare reads `wrangler.jsonc` from the branch it builds. A build on a branch with no site files fails.
- Keep the `routes` in `wrangler.jsonc` commented out until cutover.

## Cutover to airfm.com.au (PLANNED)
Do not start until the director has agreed. Checklist:
1. Export every DNS record at Crazy Domains. Note Google Workspace MX, SPF, DKIM and DMARC.
2. Add the domain to Cloudflare. Copy and compare every record before changing nameservers. DKIM CNAMEs must be **DNS only** (grey cloud).
3. Change nameservers at Crazy Domains. Wait for it to take effect; check email still works.
4. Attach **both** `airfm.com.au` and `www.airfm.com.au` to the Worker (a missing `www` gives a 522). Uncomment `routes` in `wrangler.jsonc` or add them in the dashboard.
5. Add the `Sitemap:` line to `robots.txt` and submit in Search Console.
6. Keep the old WordPress site available until the new one is confirmed.
7. Update this guide and `docs/environments.md`.

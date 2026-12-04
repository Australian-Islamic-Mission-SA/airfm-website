# Environments

| Env | Branch | Hostname | Notes |
|---|---|---|---|
| Production | `main` | `airfm.com.au` (canonical) and `www.airfm.com.au`, both registered as custom domains on the Worker | Not live on Cloudflare yet. The old WordPress site stays live until cutover is approved |
| Preview / staging | any non-`main` branch | `*.previews.airfm.com.au` (planned) | Needs DNS on Cloudflare, so not available yet |
| Proof of concept (now) | any | default `*.workers.dev` URL of the Worker | Used to show the director. Connor creates the Worker in the station's Cloudflare account |

## Plan
1. **Now:** DNS stays at Crazy Domains. The site is shown on the `workers.dev` URL only. No DNS changes.
2. **After the director agrees:** move DNS hosting to Cloudflare (copy and compare every record first, especially Google Workspace MX, SPF, DKIM, DMARC), enable previews on `*.previews.airfm.com.au`, then register both `airfm.com.au` and `www.airfm.com.au` as custom domains on the Worker at cutover (uncomment `routes` in `wrangler.jsonc`, or add them in the Cloudflare dashboard). `www` is not a CNAME redirect to the apex; each is its own Worker domain (a missing `www` gives a 522). The canonical URL is the apex, which is what `sitemap.xml` uses.

## Behaviour that depends on hostname
- `public/assets/js/config.js`: only `airfm.com.au` and `www.airfm.com.au` count as production. Every other host (`workers.dev`, `previews.airfm.com.au`, localhost) gets `<meta name="robots" content="noindex, nofollow">`.
- No page hard-codes a domain. Links are root-relative. `sitemap.xml` must use absolute URLs, so it lists `https://airfm.com.au/...`. It is advertised only at cutover (no `Sitemap:` line in `robots.txt` yet; add it then, and submit in Search Console).
- Note: `workers.dev` still serves `robots.txt` as "Allow", so noindex relies on the meta tag.

No secrets, variables or other DNS records exist yet. Record each one here when created.
Preview locally: `npm install && npx wrangler dev`.

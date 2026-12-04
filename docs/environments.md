# Environments

| Env | Branch | Worker | Hostname | Notes |
|---|---|---|---|---|
| Production | `main` | `airfm-website` | TODO (`www.airfm.com.au` and apex, after cutover) | Live WordPress stays untouched until cutover is approved |
| Staging | `staging` (and any other branch) | Cloudflare preview build / `*.workers.dev` | TODO | `config.js` adds `noindex` on every host except production |

No secrets, variables or DNS records exist yet. Add each one here when created.
Preview locally: `npm install && npx wrangler dev`.

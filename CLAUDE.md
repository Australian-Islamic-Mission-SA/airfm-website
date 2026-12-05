# AIRFM website

Static site for AIR 101.5 FM (Adelaide Islamic Radio), a weekly Sunday 9-10am program on Radio Adelaide 101.5 FM (not its own station). Served by a Cloudflare Worker with static assets.

- Site files are in `public/`. Plain HTML, CSS and JS. No build step.
- Config: `wrangler.jsonc`. Preview with `npx wrangler dev`.
- Colours are CSS variables at the top of `public/assets/css/style.css`, taken from the logo (deep green, bright green, gold).
- Pages share a header and footer, copied into each HTML file. Change all pages when editing them.
- Placeholder text is marked in [square brackets]. Do not invent station facts; ask.
- Do not change anything live or open a PR unless asked. Scope and ideas: `BACKLOG.md`.
- Lessons from earlier projects: attach both apex and `www` to the Worker (else 522); DKIM CNAMEs in Cloudflare must be DNS only; match Turnstile test and real keys per environment.
- Operations docs for volunteers are in `docs/ops/` (index: `docs/ops/README.md`). When a change affects how something is done (events, deploys, accounts, DNS, forms), update the matching guide in the same change and its "Last checked" date. Mark unbuilt things PLANNED.
- Read `docs/project-context.md` first and keep it updated. Environments: `docs/environments.md`.
- What's on is fed from `public/data/events.json`. `public/assets/js/config.js` picks settings by hostname. Only `airfm.com.au` and `www` are production; `*.workers.dev` and `*.previews.airfm.com.au` are noindexed.
- Hosting plan: DNS stays at Crazy Domains until the director agrees. For now the proof of concept runs on the default `workers.dev` URL. Production custom domains are `airfm.com.au` (canonical) and `www.airfm.com.au`, both registered on the Worker itself (not a www CNAME redirect); `routes` in `wrangler.jsonc` stay commented out until cutover. Do not hard-code domains in pages. See `docs/environments.md`.
- Australian English.

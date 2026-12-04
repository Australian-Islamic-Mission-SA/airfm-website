# AIRFM website

Static site for AIR 101.5 FM (Adelaide Islamic Radio), served by a Cloudflare Worker with static assets.

- Site files are in `public/`. Plain HTML, CSS and JS. No build step.
- Config: `wrangler.jsonc`. Preview with `npx wrangler dev`.
- Colours are CSS variables at the top of `public/assets/css/style.css`, taken from the logo (deep green, bright green, gold).
- Pages share a header and footer, copied into each HTML file. Change all pages when editing them.
- Placeholder text is marked in [square brackets]. Do not invent station facts; ask.
- Do not change anything live or open a PR unless asked. Scope and ideas: `BACKLOG.md`.
- Lessons from earlier projects: attach both apex and `www` to the Worker (else 522); DKIM CNAMEs in Cloudflare must be DNS only; match Turnstile test and real keys per environment.

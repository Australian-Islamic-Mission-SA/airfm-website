# Contact form

- **Status:** Page is LIVE but only shows a "not switched on yet" message. Sending is **PLANNED** (backend not built).
- **Audience:** ICT person
- **Last checked:** 2026-12-05

## What exists
- The form on `/contact/` with validation and a honeypot spam trap.
- A single setting, `contactEndpoint` in `public/assets/js/config.js`. While it is `null`, nothing is sent.
- A reserved spot for the Cloudflare Turnstile bot check (not wired).

## Switching it on (once the backend exists)
1. Build the backend to match [the contract](../contact-form-contract.md).
2. Set `contactEndpoint` in `config.js` for staging first, test from a preview URL, then production.
3. Add Turnstile: set `turnstileSiteKey`, render the widget in `#turnstile-slot`, and verify on the backend. Use test keys on staging and real keys on production.
4. Change the status above to LIVE and update the date.

# Contact form: backend contract

- **Status:** Frontend is built. Backend is **PLANNED** (not built). Platform not decided (AWS, Cloudflare Worker or other).
- **Audience:** whoever builds the backend
- **Last checked:** 2026-12-05

The form is `public/contact/index.html`, handled by `public/assets/js/contact.js`. The endpoint URL is `contactEndpoint` in `public/assets/js/config.js` (`null` until the backend exists; then the form shows a "not switched on yet" message and sends nothing).

## Request
`POST <contactEndpoint>`, `Content-Type: application/json`

| Field | Type | Rules |
|---|---|---|
| `name` | string | required, 1 to 100 characters after trimming |
| `email` | string | required, valid email, up to 254 characters |
| `enquiryType` | string | required, one of `general`, `volunteer`, `sponsorship`, `technical`, `other` |
| `message` | string | required, 10 to 2000 characters after trimming |
| `website` | string | honeypot. Real people leave it empty. If non-empty, return `200` and discard silently |
| `turnstileToken` | string or null | PLANNED. Cloudflare Turnstile token. Once enabled, verify server side with the secret key and reject with `403` if missing or invalid |
| `pageUrl` | string | path of the page, informational only |

The backend must revalidate everything (the browser checks are for convenience only), cap the body at about 8 KB, ignore unknown fields, and escape content before putting it in an email or page.

## Responses
JSON body for all of them.

| Status | When | Body |
|---|---|---|
| 200 | Accepted (or honeypot tripped) | `{"ok":true}` |
| 400 | Validation failed | `{"ok":false,"fields":{"email":"Please enter a valid email address."}}` keys are field names, values are messages safe to show |
| 403 | Turnstile failed (once enabled) | `{"ok":false}` |
| 413 | Body too large | `{"ok":false}` |
| 429 | Rate limited | `{"ok":false}` |
| 5xx | Server error | `{"ok":false}` |

The form shows a friendly message for each of these and never shows raw server text.

## CORS
Allow `POST` and `OPTIONS` with `Content-Type` from the production origins (`https://airfm.com.au`, `https://www.airfm.com.au`) and, for the staging endpoint only, the `workers.dev` and `previews.airfm.com.au` origins. Do not use `*` on production.

## Still to decide
- Where messages go (inbox address is an open item; placeholder only) and whether to also store them.
- Rate limit numbers and Turnstile site and secret keys (use test keys on staging and real keys on production).
- Send a confirmation to the sender, or not.

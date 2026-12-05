# Backlog

Not started. Each needs a decision from the station before work begins.

- [ ] Sign up, log in and register. Dropped for now (WordPress membership features). Confirm whether they are needed at all.
- [ ] Submit an event form (needs a form backend, spam protection and a place to receive submissions).
- [ ] Contact form: frontend built (see `docs/ops/contact-form.md`); backend, Turnstile and inbox address still to do. "Submit a question to the show" form not started. Original item: Contact form and "Submit a question to the show" form (Turnstile + backend, or a Google Form).
- [ ] Real live stream URL in `public/listen/index.html` (`data-stream` attribute).
- [ ] Final copy: About text, quotation, program guide, contact email (placeholders marked in square brackets).
- [ ] Station-owned accounts: GitHub organisation, Cloudflare, domain, and DNS (see `docs/project-context.md` in the project brief).
- [ ] Now-playing display, catch-up audio, stream uptime alerts.
- [x] Redirects for old WordPress URLs: done in `public/_redirects`. Remove member-page entries if accounts are ever built.
- [ ] Who edits What's on (see project brief section 5). For now edit `public/data/events.json`.
- [ ] Radio Adelaide stream terms; catch-up audio and music licences.

## Accounts, DNS and discovery (added 2026-12-05)

AIMSA is the parent non-profit and owns all of these. Use role addresses in the station's Google Workspace for Nonprofits, MFA, and at least two recovery people.

- [ ] Fix the DMARC policy (and check SPF and DKIM) after DNS moves to Cloudflare. It was not set up correctly originally. Remember DKIM CNAMEs must be DNS only.
- [ ] Set up a Google Business Profile for AIR FM.
- [ ] Claim the domain in Google Search Console and Bing Webmaster Tools (DNS TXT verification once DNS is in Cloudflare; submit the sitemap).
- [ ] Set up an AWS account for AIMSA, separate from Connor's Rihla Fragrances account. Needs a role-address root email, root MFA, budget alert and an admin user or IAM Identity Center. Only needed if AWS is chosen for a backend (see the cloud platform decision).
- [ ] Move the ops docs (`docs/ops/`) to a separate repo, and possibly build a static HTML wiki / knowledge base for AIMSA and AIR FM, possibly on a subdomain. Ideally it requires login (for example Cloudflare Access, free for up to 50 users), but public is acceptable for now. If public, keep sensitive details (account owners, recovery info) out of it.
- [ ] More to come.

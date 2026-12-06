# AIR FM: project context

Copy of the project brief lives in the project files (`project-context.md`). Facts confirmed so far:

- AIR 101.5 FM, Adelaide Islamic Radio, is a weekly one-hour program, Sundays 9-10am, on Radio Adelaide 101.5 FM. It is not a station with its own transmitter or stream.
- Old site: WordPress (Astra, Elementor), canonical host `https://www.airfm.com.au`. Public review: see project files `discovery/current-site-review.md`.
- Goal: static Cloudflare Worker site, deployed from GitHub, cheap and easy to hand over.
- Pages: Home, About, What's on, Listen, Contact. What's on is fed from `public/data/events.json`.
- Decisions (2026-12-04, Connor): skip WordPress discovery; rebuild from scratch in a similar look using logo colours; drop sign up, log in, register and submit an event (see `BACKLOG.md`); Listen page now embeds a proof-of-concept podcast episode (HeyGen) instead of a placeholder stream (2026-12-06; direction is moving towards a podcast).

## Open
- Real stream URL and terms (Radio Adelaide), catch-up audio and music licences.
- Domain, registrar, DNS host, WordPress host and renewal.
- Who edits What's on and the program name; real contact details and social links.
- Station-owned GitHub, Cloudflare and domain accounts.

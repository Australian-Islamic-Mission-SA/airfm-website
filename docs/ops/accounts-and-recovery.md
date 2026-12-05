# Accounts, ownership and recovery

- **Status:** Template. Fill in the [square brackets] with real details; I do not know them.
- **Audience:** Committee and ICT person
- **Last checked:** 2026-12-05

**Rule: the station owns every account, not an individual.** Each account uses a station role address (for example `[it@...]` in the station's Google Workspace), has at least two people who can recover it, and has multi-factor authentication (MFA) on.

Never write passwords, API keys or recovery codes here. Keep them in [the station password manager, to be decided].

| Account | Used for | Owner (role address) | Admins / recovery people | Current state |
|---|---|---|---|---|
| Google Workspace | Email, Drive, Sheets | [station address] | [names] | Exists |
| GitHub | Site code (`Australian-Islamic-Mission-SA/airfm-website`) | [station organisation] | [names] | Repo now lives in the Australian-Islamic-Mission-SA GitHub organisation. Confirm owners and recovery people |
| Cloudflare | Hosting the site | [role address] | [names] | Created 2026-12-04 under Connor. To move to station ownership |
| Domain registrar (Crazy Domains) | `airfm.com.au` registration and DNS | [who] | [names] | Details to confirm |

## Recovery basics
- **Lost a login:** use the service's "forgot password" with the role address; the role address's inbox must be reachable by two people.
- **Lost MFA device:** use the saved backup codes. Store them with the password manager, not on one person's phone.
- **Someone leaves:** remove their access to GitHub, Cloudflare, Google Workspace and the password manager the same day; change shared passwords.
- **Site broken:** roll back the last deploy (see [Deploys and previews](deploys-and-previews.md)).
- **Domain at risk of expiring:** confirm the renewal date and the registrar contact email each year [date to confirm].

## To do
- Move GitHub and Cloudflare to station-owned accounts.
- Name the second recovery person for each account.
- Record the domain renewal date.

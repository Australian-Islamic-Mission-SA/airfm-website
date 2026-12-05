# Update What's On events

- **Status:** Method A is LIVE. Method B (Google Sheet) is **PLANNED** and not built.
- **Audience:** Method A: ICT person. Method B: any volunteer.
- **Last checked:** 2026-12-05

The What's On page reads `public/data/events.json`. Past events disappear by themselves (dates are compared with today in Adelaide time). The weekly program line (Sunday 9am–10am) comes from the same file.

## Method A (LIVE): edit the file on GitHub
You need a GitHub login with access to `Australian-Islamic-Mission-SA/airfm-website`.

1. Open the repository on GitHub, then `public` → `data` → `events.json`.
2. Click the pencil icon (Edit).
3. Add an event inside the `"events": [ ]` list. Copy this shape:
   ```json
   {
     "title": "Community iftar",
     "date": "2026-12-20",
     "time": "6pm",
     "location": "Venue name, suburb",
     "details": "Optional extra info"
   }
   ```
   - Dates are `YYYY-MM-DD`.
   - Put a comma between events, but not after the last one.
   - Keep the double quotes exactly as shown.
   - `time`, `location` and `details` may be left out.
4. Commit the change. For now, commit to a new branch and open a pull request, so Cloudflare builds a preview you can check. (Committing straight to `main` goes live.)
5. Open the preview link, check the What's On page, then merge.
6. The live site updates in about a minute. Hard refresh (Ctrl+Shift+R) if you still see the old list.

**If the page says "Events could not be loaded":** the JSON has a typo (usually a missing or extra comma). Paste the file into jsonlint.com to find it, or undo the commit on GitHub.

## Method B (PLANNED): Google Sheet
Idea from the editing-options comparison (https://claude.ai/artifact/TMSE7sHWFCrkME7TL1za5Q). Volunteers edit rows in a Google Sheet owned by the station's Workspace. Nothing is built yet and the design may change. Rough plan:

- A Sheet with columns `title, date, time, location, details`, shared with the editors.
- The site gets events from the Sheet, either by publishing the Sheet as CSV and fetching it, or a scheduled job that writes `events.json`. Decision pending (Connor).
- Volunteers would only ever edit the Sheet: add a row, use `YYYY-MM-DD` dates, done.

When this is built, replace this section with the real steps, change the status above to LIVE, and update the index.

## Decisions pending
- Who may edit events (about 4 active members).
- Real program name (currently a placeholder in `events.json`).

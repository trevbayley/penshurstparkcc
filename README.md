# Penshurst Park Cricket Club website

Static website for Penshurst Park Cricket Club.

## Main files
- `index.html` - site shell and asset references.
- `data.js` - club content: links, sponsors, events, history, honours, teams and coaches.
- `app.js` - page logic, navigation and seasonal themes.
- `styles.css` - site styling and responsive presentation.
- `robots.txt`, `sitemap.xml` - search engine files.
- `scripts/` - `stamp-version.js` (cache-busting), `build-pages.js` (clean-URL page files), `dev-server.js` / `dev-server.py` (local preview).
- `media/` - club, team, history, event, sponsor, poster and seasonal images.

## Updating the site
Regular content is maintained in `data.js`. Key sections include `CFG`, `CLUB_DATA`, `COACHING_TEAM`, `TEAM_DIRECTORY`, `HONOURS_ROLES`, `BATTING_RAW` and `BOWLING_RAW`.

`PHOTO_NAMES` in `data.js` lists the people in team photos (image, names, and pin positions as a percentage of the photo's width and height). It powers the name search and the names shown under each photo, so names and pins must match one to one.

Cache-busting is automatic. The `?v=` values on `styles.css`, `data.js` and `app.js` in `index.html` are stamped with a hash of each file when the site is deployed (`.github/workflows/deploy.yml`), so there is nothing to edit by hand. To stamp them locally, for example when previewing, run `node scripts/stamp-version.js`.

Publishing: pushing to `main` deploys the site through GitHub Actions. This needs Settings > Pages > Source set to "GitHub Actions" (one-time).

## Dates and seasons
What changes with the date, and what does not (all in `app.js` unless noted). Dates use the visitor's own device clock, not the server's.

| What | When it changes | How |
|---|---|---|
| Christmas theme | 12 December to 6 January | Automatic |
| Easter theme | Good Friday to Easter Monday (England and Wales bank holiday weekend) | Automatic; Easter is calculated each year |
| Halloween theme | 31 October to 5 November | Automatic |
| Normal theme | All other dates | Automatic |
| Members area training schedules | Winter schedule opens by default 1 October to 14 April; summer schedule 15 April to 30 September | Automatic; visitors can open either one |
| Team history photos | When `teamPhotos` in `data.js` gains a photo with a newer `season` | Automatic; the previous newest season then appears in Team history |

A visitor can tap the club crest on the Home page to preview another theme. This lasts only for that browser session and is never stored. To change the theme dates, edit the `automatic=` line near the top of `app.js`; to change the training season dates, edit `winterOpen` in the Members area code.

## Page addresses
Pages use clean addresses without a `#`: `/history/`, `/teams/`, `/aboutus/` and so on (home is `/`). Old links such as `/#history` still work and are converted automatically. Because this is a single-page site, the deploy step (`scripts/build-pages.js`) creates a small folder for each page listed in `const pages={...}` in `app.js`, plus `404.html`. If you add a page, add it to that list and to `sitemap.xml`; nothing else is needed.

To preview locally with these addresses, run `py scripts/dev-server.py` (Windows with Python) or `node scripts/dev-server.js` (with Node), then open http://localhost:8080/. The usual `python -m http.server` cannot serve `/history/` after a reload.

The site works from any folder, including a test sub-folder (for example `/test/history/`), because links are worked out from where `app.js` is loaded. If `index.html` is opened straight from disk (double-click, a `file:///` address), browsers cannot show a different address per page, so the address stays on `index.html` (no `#`) while the pages, Back and Forward still work; reloading returns to the home page. For real page addresses, preview through `dev-server`. On a plain static server without the deploy step, in-site clicks work but reloading `/history/` shows "not found".

## Images
Keep media filenames and code references synchronised. WebP is the standard site image format. Historical photographs should be preserved rather than reconstructed: retain original people, faces, clothing, objects, lettering, names, frames and genuine historical detail.

## Testing before publishing
- Check desktop and mobile layouts.
- Check navigation, History tabs and controls, team/coaching accordions and external links.
- Confirm all changed media paths exist and match the code.
- Confirm no unrelated content or styling has changed.

## Site
Penshurst Park Cricket Club  
Penshurst Place, Penshurst, Tonbridge, Kent TN11 8DH

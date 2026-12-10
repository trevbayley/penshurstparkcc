# Penshurst Park Cricket Club website

Static website for Penshurst Park Cricket Club.

## Main files
- `index.html` - site shell and asset references.
- `data.js` - club content: links, sponsors, events, history, honours, teams and coaches.
- `app.js` - page logic, navigation and seasonal themes.
- `styles.css` - site styling and responsive presentation.
- `robots.txt`, `sitemap.xml` - search engine files.
- `media/` - club, team, history, event, sponsor, poster and seasonal images.

## Updating the site
Regular content is maintained in `data.js`. Key sections include `CFG`, `CLUB_DATA`, `COACHING_TEAM`, `TEAM_DIRECTORY`, `HONOURS_ROLES`, `BATTING_RAW` and `BOWLING_RAW`.

Cache-busting is automatic. The `?v=` values on `styles.css`, `data.js` and `app.js` in `index.html` are stamped with a hash of each file when the site is deployed (`.github/workflows/deploy.yml`), so there is nothing to edit by hand. To stamp them locally, for example when previewing, run `node scripts/stamp-version.js`.

Publishing: pushing to `main` deploys the site through GitHub Actions. This needs Settings > Pages > Source set to "GitHub Actions" (one-time).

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

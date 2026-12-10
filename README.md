# Penshurst Park Cricket Club website

Static website for Penshurst Park Cricket Club.

## Main files

- `index.html` - page shell, navigation containers, footer and links to the site assets.
- `app.js` - site content, page rendering and interactive behaviour.
- `styles.css` - layout, responsive styling, history and honours-board presentation, and seasonal themes.
- `media/` - club, team, history, event, sponsor, poster and seasonal images.

## Running locally

Keep the site files and the `media` directory together with their existing relative paths. Open `index.html` in a browser to view the site locally.

## Updating content

Most regularly edited site content is held in `app.js`.

Key sections include:

- `CFG` - contact details, registration links, team photographs, sponsors and other configuration.
- `CLUB_DATA` - events, club history and useful links.
- `COACHING_TEAM` - coaching qualifications and roles.
- `TEAM_DIRECTORY` - playing sections, teams and current leagues.
- `HONOURS_BOARD` - President, Chair, Club Captain, batting and bowling honours.
- `BATTING_RAW` and `BOWLING_RAW` - historical performance entries used by the honours boards.

After changing `app.js` or `styles.css`, update the corresponding version query in `index.html` so browsers fetch the new file rather than a cached copy.

## Images and media

Use the existing `media/` folder structure and keep filenames in the code synchronised with the actual files. WebP is the standard image format used throughout the site.

Historical photographs should be treated as restoration material rather than recreated artwork. Preserve the original people, faces, clothing, objects, lettering, names, frames and other genuine historical detail. Prefer authentic imperfections where repair would require invented detail.

## Responsive and accessibility behaviour

The site includes desktop and mobile layouts, keyboard-accessible controls, focus styling, reduced-motion handling and responsive History navigation. Changes should preserve these behaviours.

## History section

The History page contains four views:

1. Club history
2. Team history
3. Events history
4. Honours Board

Club, Team and Events History share navigation behaviour. The Honours Board has its own board navigation and presentation.

## Seasonal themes

The site includes Normal, Christmas, Easter and Halloween display modes. Seasonal presentation is controlled by `app.js` and `styles.css`, with supporting assets under `media/seasonal/`.

## Deployment checks

Before publishing an update:

1. Confirm that changed asset paths and filenames exist and match the code exactly.
2. Check that `index.html` references the intended versions of `app.js` and `styles.css`.
3. Test both desktop and mobile layouts.
4. Check navigation, History tabs and controls, team/coaching accordions and external links.
5. Confirm that no unrelated content or styling changed.

## Site

Penshurst Park Cricket Club  
Penshurst Place, Penshurst, Tonbridge, Kent TN11 8DH

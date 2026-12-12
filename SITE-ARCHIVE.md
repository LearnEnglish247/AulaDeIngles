# Site notes

## Live

The public site is the one-room model: groups of at most 4, in a study room in a private home in Nava, by appointment. The homepage is an editorial page with a top navigation bar. It is live now — there is no “Apertura 2027” line.

The hero image is an illustration (`assets/aula-ilustracion.svg`), captioned so it can be swapped for a photograph of the empty room. Do not publish children’s faces.

## Older snapshots

Branch **`site-full-ready-2027`** is a snapshot from the earlier full-site period (sidebar, classroom photo, opening in 2027). Do not restore that positioning onto `main`.

## Do not

- Do not republish `/noche-de-ajedrez/`. Public social evenings in the apartment are off the site; the path redirects home.
- `/la-academia/` redirects to `/#espacio`.
- `/fincalimpia/` has been removed from this repo and must not return on this domain. Do not publish `/tienda/` or `/merch/` in the sitemap or navigation.
- Do not load Google Fonts from `fonts.googleapis.com` / `fonts.gstatic.com`.
- The level-test Google Form is embedded on `/prueba-de-nivel/`. Do not publish spreadsheet edit URLs or the operator Gmail on the public pages.
- Do not put a street address, legal name, NIF or personal Gmail on marketing pages. `/aviso-legal.html` stays `noindex, nofollow`.

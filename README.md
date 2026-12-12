# Aula de Inglés Nava — englishstudy.club

Public site for **Aula de Inglés Nava**: one quiet study room in a private home in Nava, groups of at most four students, by appointment. Design Board A · Refined Classic.

## Live site

- Homepage: slim top bar (logo, short links, one button — «Pide información»), single-column editorial layout, and an illustrative classroom image labelled «Así será el aula (imagen ilustrativa)» until a real photo of the finished room replaces it.
- The fixed sidebar and the stock classroom photo are no longer used. The existing logo and the core palette stay: navy `#023C78`, ink `#022F5E`, burgundy `#8F1731`, gold `#D4A63A`, cream `#F7F4EF`.
- Fonts: Libre Baskerville + Inter, self-hosted under `assets/fonts/` (no Google Fonts).
- Logo in the bar: `assets/logo-mobile-banner.png` (same mark as `assets/logo-sidebar.png`).
- Public email: `info@englishstudy.club` (see `ops/EMAIL-ROUTING.md`).
- Public place name: **Nava**. The street address is given only when a place is confirmed. It is not on the marketing pages.
- WhatsApp `644 852 762` stays public, for adults. Prueba de nivel: embedded Google Form. A 15-minute Cal.com call sits on the contact section.
- Business English is online. In-person groups are niños (6–11), jóvenes (12–17) and adultos (18+). There is no minimum group size and no enrolment fee.
- Legal page: `/aviso-legal.html` is `noindex, nofollow`, linked only from the footer. It keeps the existing identification and does not add a home address. `/privacy.html` redirects there.
- `/noche-de-ajedrez/` and `/la-academia/` redirect away. There is no shop.

## Local preview

```bash
python3 -m http.server 8080
# open http://127.0.0.1:8080/
```

## Ops

- Email routing checklist: `ops/EMAIL-ROUTING.md`

## Hosting and deploy (Cloudflare Workers)

The site is served by the Cloudflare Worker `englishstudy-club` using Workers static assets, so Cloudflare issues and renews the TLS certificate. GitHub Pages on `main` is kept only as a fallback.

- Config: `wrangler.jsonc` (assets are the repo root; `.assetsignore` keeps docs, `workers/`, `ops/`, `merch/`, `CNAME` and the config itself off the public site).
- `cloudflare/worker.js` keeps the old GitHub Pages URL behaviour: http and www redirect (301) to `https://englishstudy.club`, `/page.html` and `/dir/index.html` return 200, `/dir` redirects (301) to `/dir/`, and HSTS is sent. It also 301s `/noche-de-ajedrez/` to `/` and `/la-academia/` to `/#espacio`.
- DNS for `englishstudy.club` (3 A records to `185.199.*`) and `www` (CNAME to `learnenglish247.github.io`) stays **Proxied** (orange cloud). The GitHub IPs are only placeholder origins: the Worker routes `englishstudy.club/*` and `www.englishstudy.club/*` (`routes` in `wrangler.jsonc`) answer every request, so traffic never reaches GitHub Pages. Do not switch these records back to DNS only, or the site goes back to GitHub Pages and its certificate.
- Preview URL: https://englishstudy-club.coppercloud47.workers.dev

Deploy by hand after merging to `main` (there is no CI deploy):

```bash
git checkout main && git pull
npx wrangler deploy        # needs Node 22+ and `wrangler login`
# On a machine with older Node: bun "$(npm root -g)/wrangler/bin/wrangler.js" deploy
```

Then check `https://englishstudy.club/`, `/aviso-legal.html`, `/prueba-de-nivel/`, `/robots.txt` and `/sitemap.xml` return 200, and `/noche-de-ajedrez/` returns 301.

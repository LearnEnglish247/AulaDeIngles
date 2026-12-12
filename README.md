# Aula de Inglés Nava — englishstudy.club

Public site for **Aula de Inglés Nava**: inglés en grupos de máximo 4, en un aula tranquila de una casa particular en Nava (Asturias). Profesor nativo. Clases con cita previa. Inglés para negocios es online.

This is the scaled-back one-room model (Design Board A · Refined Classic). The old fixed sidebar and the stock classroom photo are gone. The existing logo and the core palette stay: navy `#023C78`, ink `#022F5E`, burgundy `#8F1731`, gold `#D4A63A`, cream `#F7F4EF`. Headings are self-hosted Libre Baskerville; body text is self-hosted Inter.

## Live pages

- Homepage: editorial single column, slim top navigation, hero illustration labelled “Así será el aula (ilustración)”. Swap that file (`assets/aula-ilustracion.svg`) for a real photo of the empty room later. Do not use photographs of children’s faces.
- Groups: Niños (6–11), Jóvenes (12–17) and Adultos (18+) in the room; Negocios online. No minimum group size. Same 60-minute length for every group (one or two classes a week).
- Prices, without an enrolment fee: 45 €/mes (1 × 60 min), 75 €/mes (2 × 60 min), 25 €/hora individual, negocios online 30 €/hora individual or 50 €/hora for a team of 2–4.
- Logos: `assets/logo-mobile-v9.png` in the top bar (the existing wordmark). Fonts live under `assets/fonts/` (no Google Fonts).
- Public email: `info@englishstudy.club` (see `ops/EMAIL-ROUTING.md`).
- Public place name: **Nava**. The street address is sent only after a place is confirmed. It is not on the site.
- Contact: the Google Form on the homepage, the 15-minute Cal.com call, and WhatsApp **644 852 762** for families and adult students. Level test: `/prueba-de-nivel/`.
- Legal page: `/aviso-legal.html` is `noindex, nofollow` and linked only from the footer. It keeps the legal name already on file. Do not add a home address, and do not put the legal name, NIF or personal Gmail on marketing pages.
- `/noche-de-ajedrez/` and `/la-academia/` redirect away (chess nights and the old “centro” stub are unpublished).
- There is no shop.

## Local preview

```bash
python3 -m http.server 8080
# open http://127.0.0.1:8080/
```

## Ops

- Email routing checklist: `ops/EMAIL-ROUTING.md`

## Hosting and deploy (Cloudflare Workers)

The site is served by the Cloudflare Worker `englishstudy-club` using Workers static assets, so Cloudflare issues and renews the TLS certificate. GitHub Pages on `main` is kept only as a fallback.

Do not deploy a branch until it has been reviewed. Deploy by hand from `main` after merge (there is no CI deploy):

- Config: `wrangler.jsonc` (assets are the repo root; `.assetsignore` keeps docs, `workers/`, `ops/`, `merch/`, `CNAME` and the config itself off the public site).
- `cloudflare/worker.js` keeps the old URL behaviour (http and www redirect to `https://englishstudy.club`, `/page.html` answers 200, HSTS) and 301s `/noche-de-ajedrez/` to `/` and `/la-academia/` to `/#espacio`.
- DNS for `englishstudy.club` (3 A records to `185.199.*`) and `www` (CNAME to `learnenglish247.github.io`) stays **Proxied** (orange cloud). The GitHub IPs are only placeholder origins: the Worker routes `englishstudy.club/*` and `www.englishstudy.club/*` answer every request, so traffic never reaches GitHub Pages. Do not switch these records back to DNS only, or the site goes back to GitHub Pages and its certificate.
- Preview URL: https://englishstudy-club.coppercloud47.workers.dev

```bash
git checkout main && git pull
npx wrangler deploy        # needs Node 22+ and `wrangler login`
# On a machine with older Node: bun "$(npm root -g)/wrangler/bin/wrangler.js" deploy
```

Then check `https://englishstudy.club/`, `/aviso-legal.html`, `/prueba-de-nivel/`, `/robots.txt` and `/sitemap.xml` return 200, and `/noche-de-ajedrez/` returns 301.

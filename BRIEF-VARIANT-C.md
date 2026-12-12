# Site brief — englishstudy.club

Public site for **Aula de Inglés Nava**. One quiet study room in a private home in Nava, groups of at most 4, by appointment. Inglés para negocios is online only.

## Direction

Design Board A · Refined Classic. Slim top navigation (logo, short links, one CTA: “Pide información”) and a calm single-column editorial page. Not a school-portal sidebar.

The old locks on the fixed sidebar and the stock classroom photo are lifted. Keep the existing logo and the core palette.

## Hard locks

- **Logo:** the existing wordmark already in the repo (`assets/logo-mobile-v9.png` in the bar; `assets/logo-sidebar.png` remains on disk). Do not invent a new crest or wordmark.
- **Fonts:** Libre Baskerville (headings) + Inter (body), self-hosted. No Google Fonts.
- **Colors:** navy `#023C78`, ink `#022F5E`, burgundy `#8F1731`, gold `#D4A63A`, cream `#F7F4EF`.
- **Hero:** illustrated empty room, caption “Así será el aula (ilustración)”, file `assets/aula-ilustracion.svg`. Replace later with a real photo of the finished room. Never children’s faces, and no photoreal AI images of children.
- **Positioning:** live now. Do not write “Academia”, “escuela”, “El centro”, “Apertura 2027”, “Ubicación por confirmar”, or a future opening. Do not say the groups hold 8.
- **Address:** the public place name is **Nava**. Do not publish a street, house number, legal name, NIF or personal Gmail on marketing pages. The exact address is sent only after a place is confirmed.
- **Public email:** **info@englishstudy.club**. Never publish `coppercloud47@gmail.com`.
- **Teacher:** “profesor nativo”. Do not put the teacher’s name on marketing pages until he asks.
- **WhatsApp:** 644 852 762, for families and adult students. Under-14s: an adult writes.
- **Legal:** `/aviso-legal.html` stays `noindex, nofollow`, linked only in the footer. Do not add a home address to it.
- **Unpublished:** `/noche-de-ajedrez/` redirects home. `/la-academia/` redirects to `/#espacio`.
- No AdSense. No shop / products / Shopify storefront.

## Function

1. Homepage sections: inicio, cómo funciona, `#espacio`, `#clases`, `#metodo`, `#precios`, `#ubicacion`, `#faq`, `#empezar`.
2. Prices with no enrolment fee: 45 €/mes, 75 €/mes, 25 €/hora, negocios online 30 €/hora or 50 €/hora (team of 2–4).
3. Google Form on `/prueba-de-nivel/` and the contact form on `#empezar`. Cal.com 15-minute call. Booking does not reserve a place.
4. JSON-LD is `EducationalOrganization` only (no `LocalBusiness`).
5. Merch print SVGs may exist unlinked in `merch/shopify-print/`. They are not a live store.

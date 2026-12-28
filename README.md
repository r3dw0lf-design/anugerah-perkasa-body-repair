# Anugerah Perkasa Body Repair

Website for Anugerah Perkasa Body Repair, an auto body and paint shop on Jalan Raya Jatiasih, Bekasi, Indonesia.

Plain HTML, CSS and one small JS file. No framework, no build step, no dependencies, no cookies. Cloudflare Web Analytics (cookieless) counts visits.

## Files

- `index.html`, `privacy.html`, `404.html`: pages (Indonesian)
- `styles.css`, `app.js`: styles and behaviour
- WhatsApp message builder, open/closed status and copy-address are in `app.js`; none of it sends or stores data
- `i18n.js`: Indonesian/English switcher (English strings keyed by the Indonesian text)
- `fonts/`: Bricolage Grotesque and Hanken Grotesk (SIL OFL), self-hosted
- `icons/`: WhatsApp, Instagram and Google Maps glyphs from simple-icons
- `worker.js`: serves the static files and adds security headers (strict CSP)
- `robots.txt`, `sitemap.xml`, `favicon.svg`

## Facts used

Phone, hours, rating (4.6 from 215 reviews) and area come from the shop's Google Maps listing. Service wording and promises come from the shop's own Instagram posts. Prices are not listed because none were published.

## Photos

All photos are stand-ins hotlinked from Pexels and are not the shop's own work. Replace them with the shop's real photos: add files to `img/`, then swap the `src` and `srcset` URLs in `index.html` and update the `img-src` rule in `worker.js`.

## Deploy

Served from Cloudflare Workers with static assets: https://anugerah-perkasa-body-repair.r3dwolf.workers.dev/

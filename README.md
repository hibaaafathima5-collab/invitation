# Abhijith & Akhila — Wedding Invitation Website

A single-page, mobile-first Kerala wedding invitation site with a lit-lamp entry ritual,
scroll storytelling, an interactive RSVP-free event guide, and a gift/UPI section.

## Project Structure

```
.
├── index.html              All markup (loading screen → gate → hero → ... → footer)
├── css/
│   └── styles.css          All styles: design tokens, layout, animations
├── js/
│   └── main.js             All interactivity: lamp lighting, petals, countdown,
│                            gallery lightbox, RSVP-free calendar links, etc.
├── assets/
│   └── images/
│       ├── hero-hands.webp        Hero background illustration
│       ├── gate-door.webp         Opening-invitation background
│       ├── invite-card-bg.webp    Invitation-message card frame
│       ├── haldi.webp             Haldi event illustration
│       ├── kalyanam.webp          Wedding ceremony event illustration
│       ├── reception.webp         Reception event illustration
│       ├── mandap.webp            Venue section illustration
│       ├── pattern-tile.svg       Seamless heritage background pattern (light)
│       ├── pattern-tile-dark.svg  Seamless heritage background pattern (dark sections)
│       └── corner-ornament.svg    Ornate corner filigree used on cards
└── README.md
```

## Running It

No build step required — it's plain HTML/CSS/JS.

- **Quickest:** double-click `index.html` to open it in a browser.
- **Recommended:** serve it locally so relative paths and animations behave exactly
  as they will in production, e.g. from the project folder run:
  ```
  python3 -m http.server 8000
  ```
  then visit `http://localhost:8000`.
- **Deploying:** upload the whole folder as-is to any static host (Netlify, Vercel,
  GitHub Pages, S3, cPanel, etc). No server-side code is used.

External dependencies (Google Fonts, GSAP, ScrollTrigger, Lenis) are loaded from
CDNs in `index.html` — an internet connection is needed for those to load.

## Things You'll Want to Customize

- **Dates, times, venues** — search `index.html` for `22 August`, `23 August`,
  `JM Mahal`, and `Chemattiya Kavu Mandapam` and update as needed. The Haldi date/
  time/venue is a placeholder — please confirm the real details.
- **Countdown target** — `js/main.js`, the `weddingDate` constant near the top.
- **Google Calendar / .ics links** — `js/main.js`, `gcalUrl` and `downloadIcs()`.
- **Maps** — `index.html`, search `google.com/maps` for the embedded map and
  direction links.
- **Gift section** — `index.html`, the `#gift` section has a placeholder UPI ID
  and blank bank details — replace before sharing.
- **Photos** — the Gallery section (`#gallery`) currently uses colored placeholder
  panels labeled "Replace with photo." Swap in real photos by replacing those
  `<div class="gal-frame">` blocks with `<img>` tags (or send me the photos and
  I'll wire them in).
- **Colors/fonts** — all design tokens (`--ivory`, `--gold`, `--maroon`, fonts,
  etc.) are defined as CSS custom properties at the top of `css/styles.css`.

## Notes

- All animations (petals, lamp lighting, scroll reveals, countdown, gallery
  lightbox) are hand-written vanilla JS in `js/main.js` — no framework.
- Images are referenced as regular files under `assets/images/` rather than
  inlined, so browser caching works normally and the HTML/CSS stay readable.

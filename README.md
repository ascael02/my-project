# Personal Portfolio — `ascael02`

A fast, accessible, zero-build personal portfolio website built with semantic HTML, modern CSS (with light and dark themes), and vanilla JavaScript.

## Structure

- `index.html` — Semantic page structure, metadata, and accessible landmarks
- `styles.css` — Responsive grid layout, editorial typography, light/dark CSS tokens, and modal/toast styles
- `data.js` — Centralized profile, projects, capabilities, and experience configuration
- `script.js` — Client-side rendering, category filtering, project case-study modal, theme persistence, and contact helpers

## Customize

1. Open `data.js` and update `PORTFOLIO_DATA.profile`, `projects`, `capabilities`, and `experience` with your real details, links, and email address.
2. Adjust hero headline or About narrative directly in `index.html` if desired.
3. Update social links in the Contact section of `index.html`.

## Preview Locally

Serve the root directory with any static server, for example:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

# Thirumala Reddy — Portfolio

An Instagram-style developer portfolio built with plain HTML, CSS and JavaScript. No build step, no dependencies.

## Structure

- `index.html` — page markup (profile header, highlights, tabs, modals)
- `css/style.css` — styles, light/dark themes, responsive layout
- `js/script.js` — content (projects, stories, certificates, socials) and interactions
- `images/` — avatar, project GIFs and certificate logos

To change content, edit the data arrays at the top of `js/script.js`.

## Run locally

Any static server works, for example:

```bash
python3 -m http.server 5173
```

Then open http://localhost:5173.

## Deploy

Hosted on Vercel as a static site. `vercel.json` sets no framework and no build command, so Vercel serves the files as they are.

# Thirumala Reddy — Portfolio

A developer portfolio that looks like an operating system, built with React, Tailwind CSS, GSAP and Zustand (Vite for the build).

It changes shape with the screen:

| Screen | Look | How it works |
| --- | --- | --- |
| Laptop / desktop (≥1024px with a mouse) | macOS-style | Menu bar, project folders, a magnifying dock, and windows you can drag, resize, minimize and zoom |
| Tablet (640–1023px, or any touch-only big screen) | iPadOS-style | Home screen with widgets and an app grid; apps open full screen |
| Phone (<640px) | iOS-style | iPhone home screen; apps open full screen with a back button and home bar |

Apps: Projects (a Finder with a folder per project), About Me, Experience, Certificates, Resume, Messages (contact), Terminal (skills, plus commands: try `help`), Settings (light/dark/auto and wallpaper), and GitHub and LinkedIn shortcuts.

Link straight to an app with a hash, e.g. `/#projects` or `/#messages`.

## Structure

- `src/data/content.js` — all the content: projects, experience, skills, certificates, links. **Edit this to update the site.**
- `src/data/apps.js` — the list of apps, what sits in the dock, and the files in each project folder
- `src/store.js` — Zustand stores: open windows, device, theme and wallpaper
- `src/components/` — the "OS": window, menu bar, dock, desktop, home screen, icons, wallpaper
- `src/apps/` — what's inside each window
- `src/index.css` — colours (using `light-dark()`) and the `mac:` / `ipad:` / `ios:` / `touch:` Tailwind variants
- `public/images/` — avatar, project GIFs and certificate logos

## Run locally

```bash
npm install
npm run dev
```

Resize the browser window to see all three layouts. `npm run build` writes the production site to `dist/`.

## Deploy

Hosted on Vercel. `vercel.json` tells Vercel to run `npm run build` and serve `dist/`.

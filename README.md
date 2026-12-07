# Thirumala Reddy — Portfolio

A developer portfolio that looks like an operating system, built with plain HTML, CSS and JavaScript. No build step, no dependencies.

It changes shape with the screen:

| Screen | Look | How it works |
| --- | --- | --- |
| Laptop / desktop (≥1024px with a mouse) | macOS-style | Menu bar, desktop icons, dock, and windows you can drag, resize, minimize and zoom |
| Tablet (640–1023px, or any touch-only big screen) | iPadOS-style | Home screen with widgets and an app grid; apps open full screen |
| Phone (<640px) | iOS-style | iPhone home screen; apps open full screen with a back button and home bar |

Apps: About Me, Projects, Experience, Skills, Certificates, Messages (contact), Terminal (try `help`), Settings (light/dark/auto and wallpaper), plus Resume, GitHub and LinkedIn shortcuts.

Link straight to an app with a hash, e.g. `/#projects` or `/#messages`.

## Structure

- `index.html` — the "OS" shell: menu bar, status bar, home screen, dock
- `css/style.css` — every look. `<html data-device="mac|ipad|ios">` picks the layout; colours use `light-dark()` for light and dark themes
- `js/script.js` — content (projects, experience, skills, certificates, socials) at the top, then the window manager and each app's render function
- `images/` — avatar, project GIFs and certificate logos

To change content, edit the DATA section at the top of `js/script.js`.

## Run locally

Any static server works, for example:

```bash
python3 -m http.server 5173
```

Then open http://localhost:5173 and resize the browser window to see all three layouts.

## Deploy

Hosted on Vercel as a static site. `vercel.json` sets no framework and no build command, so Vercel serves the files as they are.

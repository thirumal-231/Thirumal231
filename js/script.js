/* =====================================================================
   Thirumal's portfolio — an "operating system" in the browser.

   One set of apps, three looks:
     • "mac"  — laptops & desktops: menu bar, dock, draggable windows
     • "ipad" — tablets (and touch-only big screens): home screen, full-screen apps
     • "ios"  — phones: iPhone-style home screen, full-screen apps with back button

   The device is stored on <html data-device="..."> and the CSS does the rest.
   To change content, edit the DATA section below.
   ===================================================================== */

/* ============================== DATA ============================== */
const RESUME = "https://docs.google.com/document/d/1CYB0zvuk7xomRb77S1RDyZBhJagk4_tEqp1qv1VP0u4/edit?usp=sharing";
const EMAIL = "isireddy.tr@gmail.com";
const GITHUB = "https://github.com/thirumal-231";
const LINKEDIN = "https://www.linkedin.com/in/thirumala231/";

const yt = (id) => ({ type: "youtube", id, thumb: `https://i.ytimg.com/vi/${id}/hqdefault.jpg` });

const PROJECTS = [
  {
    title: "Tru Kanban",
    subtitle: "Realtime collaborative board",
    dates: "Jan 2026 – Feb 2026",
    media: yt("ckxhCyL6JTw"),
    caption: [
      "Full-stack Kanban app with drag-and-drop boards and optimistic TanStack Query updates for a snappy UI.",
      "Socket.io lets you invite friends and collaborate on the same board in real time.",
      "Gemini AI helps correct or write your tasks for you.",
    ],
    tags: ["Node.js", "Express", "PostgreSQL", "DrizzleORM", "Socket.io", "React", "TanStack Query", "DnD Kit", "Gemini AI", "Tailwind CSS"],
    links: [
      { label: "Watch demo", href: "https://youtu.be/ckxhCyL6JTw", primary: true },
      { label: "Source", href: "https://github.com/thirumal-231/collaborative-kanban-be" },
    ],
  },
  {
    title: "Natours",
    subtitle: "Tour booking platform",
    dates: "Jun 2025 – Jul 2025",
    media: yt("1rJR_dsgbL4"),
    caption: [
      "Full-stack tour booking platform built on Node.js & Express following MVC, with Stripe payments for online checkout.",
      "Responsive React front end: React Query for server state, Redux Toolkit for client state, React Router for navigation.",
    ],
    tags: ["Node.js", "Express", "MongoDB", "Stripe", "React", "Redux Toolkit", "React Query", "Tailwind CSS"],
    links: [
      { label: "Live site", href: "https://natours.trustudios.in/", primary: true },
      { label: "Source", href: "https://github.com/thirumal-231/Natours" },
    ],
  },
  {
    title: "Tru Pomodoro",
    subtitle: "Focus timer",
    dates: "Side project",
    media: { type: "image", src: "images/trupomodoro.gif" },
    caption: [
      "👀 Saw this design online and recreated it as practice.",
      "📱 Fully responsive, and ⏱️ the focus / break cycle runs one after the other.",
    ],
    tags: ["HTML", "CSS", "JavaScript"],
    links: [
      { label: "Live site", href: "https://thirumal-231.github.io/Pomodoro/", primary: true },
      { label: "Source", href: "https://github.com/thirumal-231/Pomodoro" },
    ],
  },
  {
    title: "Tru Do",
    subtitle: "My first CRUD app",
    dates: "Side project",
    media: { type: "image", src: "images/tru-do.gif" },
    caption: [
      "🎉 My first fully working CRUD app: create, read, update and delete todos.",
      "🗂️ MongoDB for storage, 🌐 server-side rendering with EJS.",
    ],
    tags: ["Node.js", "Express", "MongoDB", "EJS", "Tailwind CSS"],
    links: [{ label: "Source", href: "https://github.com/thirumal-231/Tru-Do", primary: true }],
  },
  {
    title: "QR Code Generator",
    subtitle: "URL → downloadable QR",
    dates: "Side project",
    media: { type: "image", src: "images/qrcodegenerator.gif" },
    caption: [
      "🏗️ A small Express app that turns any URL into a downloadable PNG QR code.",
      "📦 Built with the qr-image package and EJS templates.",
    ],
    tags: ["Node.js", "Express", "EJS", "qr-image"],
    links: [{ label: "Source", href: "https://github.com/thirumal-231/qr-code-generator", primary: true }],
  },
];

const EXPERIENCE = [
  {
    role: "Associate Developer",
    company: "Novac Technology Solutions",
    dates: "Aug 2024 – Present · Remote",
    points: [
      "Designed backend systems that store and serve 3D asset data through REST APIs, consumed by a Unity VR client — a customer-support training platform for Punjab National Bank.",
      "Built and deployed REST APIs and WebSocket services in Node.js for realtime data sync and third-party Text-to-Speech integration, used by bank employees in an enterprise VR training app.",
    ],
    tags: ["Node.js", "REST", "WebSockets", "Unity", "TTS"],
  },
];

const EDUCATION = [
  { title: "B.Tech, Mechanical Engineering", place: "RGUKT Ongole", dates: "2019 – 2023" },
  { title: "Pre-University Course", place: "RGUKT Ongole", dates: "2017 – 2019" },
];

const SKILLS = [
  { group: "Backend & Databases", emoji: "🗄️", items: ["Node.js", "Express.js", "PostgreSQL", "MongoDB", "Mongoose", "Drizzle ORM", "WebSockets"] },
  { group: "Frontend", emoji: "🎨", items: ["React", "Redux Toolkit", "React Query", "Tailwind CSS"] },
  { group: "Languages", emoji: "💬", items: ["JavaScript", "Python", "Java", "C#", "SQL"] },
  { group: "Cloud, DevOps & Tools", emoji: "☁️", items: ["AWS", "Docker", "Vercel", "Netlify", "Jest", "Postman", "Git", "JIRA"] },
  { group: "AI & LLM tools", emoji: "🤖", items: ["Claude", "Gemini", "Cursor", "Ollama"] },
];

const CERTS = [
  { title: "Claude Code in Action", by: "Anthropic", year: "2026", logo: "images/certs/anthropic.jpg", href: "https://verify.skilljar.com/c/8kmkaetdoucr" },
  { title: "Become A Prompt Engineer", by: "Educative", year: "2025", logo: "images/certs/educative.jpeg", href: "https://www.educative.io/verify-certificate/nZp3lECrqy4PWv9nDsPDl0NxlGnWsQ" },
  { title: "Career Essentials in GitHub", by: "LinkedIn Learning", year: "2025", logo: "images/certs/github.png", href: "https://www.linkedin.com/learning/certificates/3f96825f9cc5acf280d2cef1064d95b39c0068971f184f552ef0571bba815921" },
  { title: "Career Essentials in Generative AI", by: "LinkedIn Learning", year: "2025", logo: "images/certs/microsoft.png", href: "https://www.linkedin.com/learning/certificates/a1b5204c18b53ca22c3727de2084766a66a0d7079225b3cae634e7d6b6820fd2" },
];

const SOCIALS = [
  { label: "Email", value: EMAIL, href: `mailto:${EMAIL}`, icon: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>' },
  { label: "WhatsApp", value: "Chat on WhatsApp", href: "https://wa.me/919182037368?text=Hey%20Thirumal", icon: '<path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-1.8-1.8l.8-1-1-2z"/>' },
  { label: "LinkedIn", value: "in/thirumala231", href: LINKEDIN, icon: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>' },
  { label: "GitHub", value: "thirumal-231", href: GITHUB, icon: '<path d="M9 19c-4 1.5-4-2-6-2.5m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.6 11.6 0 0 0-6 0C6.8 2.3 5.8 2.6 5.8 2.6a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4.4 9c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>' },
  { label: "X (Twitter)", value: "@thirumal_0231", href: "https://x.com/thirumal_0231", icon: '<path d="M4 4l16 16M20 4 4 20"/>' },
  { label: "Instagram", value: "@thirumal_231", href: "https://www.instagram.com/thirumal_231/", icon: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5v.01"/>' },
  { label: "YouTube", value: "@thirumal-231", href: "https://youtube.com/@thirumal-231", icon: '<rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3z"/>' },
];

/* ============================== HELPERS ============================== */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const svg = (paths, cls = "") => `<svg viewBox="0 0 24 24" class="${cls}" aria-hidden="true">${paths}</svg>`;
const ext = (href) => `href="${href}" target="_blank" rel="noopener"`;
const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch {} },
};
const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ============================== APPS ==============================
   Each app has: name, icon colors (bg), a glyph (SVG paths), and either
   - render(body, win): fills the window, or
   - href: opens an external link instead of a window.
   size = default [width, height] of the macOS window.                */
const APPS = {
  about: {
    name: "About Me", bg: ["#ff9f6b", "#ff5e62"], size: [560, 640],
    glyph: '<circle cx="12" cy="8.5" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/>',
    render: renderAbout,
  },
  projects: {
    name: "Projects", bg: ["#6ac4ff", "#0a7cff"], size: [900, 600],
    glyph: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    render: renderProjects,
  },
  experience: {
    name: "Experience", bg: ["#a29bff", "#5e5ce6"], size: [620, 600],
    glyph: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
    render: renderExperience,
  },
  skills: {
    name: "Skills", bg: ["#5ad8e6", "#0a95b5"], size: [600, 580],
    glyph: '<path d="m8 8-5 4 5 4M16 8l5 4-5 4M14 4l-4 16"/>',
    render: renderSkills,
  },
  certs: {
    name: "Certificates", bg: ["#ffe066", "#ff9f0a"], size: [640, 520],
    glyph: '<circle cx="12" cy="9" r="5"/><path d="m9 13.5-1.5 7L12 18l4.5 2.5-1.5-7"/>',
    render: renderCerts,
  },
  messages: {
    name: "Messages", bg: ["#6cf08c", "#1fbf4a"], size: [440, 620],
    glyph: '<path d="M12 4c5 0 9 3.1 9 7s-4 7-9 7c-1 0-2-.1-2.9-.4L5 19l1-3.3C4.2 14.4 3 12.8 3 11c0-3.9 4-7 9-7z"/>',
    render: renderMessages,
  },
  terminal: {
    name: "Terminal", bg: ["#4a4a4e", "#1c1c1e"], size: [640, 420],
    glyph: '<path d="m6 8 4 4-4 4M12 16h6"/>',
    render: renderTerminal,
  },
  settings: {
    name: "Settings", bg: ["#c7c7cc", "#8e8e93"], size: [520, 600],
    glyph: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
    render: renderSettings,
  },
  resume: {
    name: "Resume", bg: ["#ff7a7a", "#e0303d"], href: RESUME,
    glyph: '<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
  },
  github: {
    name: "GitHub", bg: ["#4a4a4e", "#111"], href: GITHUB,
    glyph: SOCIALS.find((s) => s.label === "GitHub").icon,
  },
  linkedin: {
    name: "LinkedIn", bg: ["#3d9bff", "#0a66c2"], href: LINKEDIN,
    glyph: '<path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>',
  },
};

// Which apps go where, per device.
const LAYOUT = {
  macDock: ["about", "projects", "experience", "skills", "certs", "messages", "terminal", "settings", "|", "resume", "github", "linkedin"],
  macDesktop: ["projects", "resume", "terminal"],
  touchDock: ["projects", "messages", "terminal", "about"],
  // Home screen grid = every app that isn't in the touch dock.
  get touchGrid() { return Object.keys(APPS).filter((id) => !this.touchDock.includes(id)); },
};

function appIcon(id, extraClass = "") {
  const a = APPS[id];
  return `<span class="app-icon ${extraClass}" style="--c1:${a.bg[0]};--c2:${a.bg[1]}">${svg(a.glyph)}</span>`;
}

/* ============================== DEVICE ==============================
   Laptop/desktop with a mouse and ≥1024px wide → mac.
   Otherwise ≥640px → ipad, smaller → ios.                              */
let device = "";
function detectDevice() {
  const mouse = matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (innerWidth >= 1024 && mouse) return "mac";
  if (innerWidth >= 640) return "ipad";
  return "ios";
}
const DEVICE_LABEL = { mac: "macOS-style (laptop)", ipad: "iPadOS-style (tablet)", ios: "iOS-style (phone)" };

function applyDevice() {
  const next = detectDevice();
  if (next === device) return;
  const prev = device;
  device = next;
  document.documentElement.dataset.device = device;
  renderDock();
  renderHome();
  $$("[data-device-label]").forEach((el) => (el.textContent = DEVICE_LABEL[device]));

  if (device !== "mac") {
    // Touch devices show one app at a time: keep only the front window.
    const front = frontWindow();
    for (const [id, w] of wins) {
      w.el.classList.remove("minimized");
      w.minimized = false;
      if (w !== front) closeApp(id, { instant: true });
    }
  } else if (prev && !wins.size) {
    openApp("about");
  }
  updateChrome();
}

/* ============================== CLOCK ============================== */
function tickClock() {
  const now = new Date();
  const time = now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  const set = (key, text) => $$(`[data-clock="${key}"]`).forEach((el) => (el.textContent = text));
  set("mac", `${now.toLocaleDateString([], { weekday: "short", day: "numeric", month: "short" })}  ${time}`);
  set("ios", time.replace(/\s?[AP]M$/i, ""));
  set("ipad-date", now.toLocaleDateString([], { weekday: "short", day: "numeric", month: "short" }));
  set("weekday", now.toLocaleDateString([], { weekday: "long" }).toUpperCase());
  set("daynum", now.getDate());
}

/* ============================== THEME & WALLPAPER ============================== */
function currentTheme() {
  return document.documentElement.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
}
function setTheme(mode) {
  // mode: "light" | "dark" | "auto"
  if (mode === "auto") delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = mode;
  store.set("theme", mode === "auto" ? null : mode);
  syncThemeColor();
  $$(".segmented [data-theme-opt]").forEach((b) => b.setAttribute("aria-checked", b.dataset.themeOpt === (store.get("theme") || "auto")));
}
function syncThemeColor() {
  $('meta[name="theme-color"]').content = currentTheme() === "dark" ? "#000000" : "#f2f2f7";
}
const WALLPAPERS = [
  { id: "sonoma", name: "Sunrise" },
  { id: "ocean", name: "Ocean" },
  { id: "dusk", name: "Dusk" },
];
function setWallpaper(id) {
  document.documentElement.dataset.wallpaper = id;
  store.set("wallpaper", id);
  $$(".wp-option").forEach((b) => b.setAttribute("aria-checked", b.dataset.wp === id));
}

/* ============================== DOCK, DESKTOP & HOME ============================== */
function renderDock() {
  const ids = device === "mac" ? LAYOUT.macDock : LAYOUT.touchDock;
  $("#dock").innerHTML = `<div class="dock-inner">${ids
    .map((id) =>
      id === "|"
        ? `<span class="dock-sep" aria-hidden="true"></span>`
        : `<button class="dock-item" data-open="${id}" aria-label="${APPS[id].name}">
             ${appIcon(id)}<span class="dock-tip">${APPS[id].name}</span><span class="dock-dot"></span>
           </button>`
    )
    .join("")}</div>`;
  updateChrome();
}

function renderHome() {
  if (device === "mac") {
    $("#desktopIcons").innerHTML = LAYOUT.macDesktop
      .map((id) => `<button class="desk-icon" data-desk="${id}">${appIcon(id)}<span>${APPS[id].name}</span></button>`)
      .join("");
    $("#appGrid").innerHTML = "";
  } else {
    $("#desktopIcons").innerHTML = "";
    $("#appGrid").innerHTML = LAYOUT.touchGrid
      .map((id) => `<button class="grid-app" data-open="${id}">${appIcon(id)}<span>${APPS[id].name}</span></button>`)
      .join("");
  }
}

function renderMenus() {
  $("#goMenu").innerHTML = Object.keys(APPS)
    .filter((id) => !APPS[id].href)
    .map((id) => `<button role="menuitem" data-open="${id}">${APPS[id].name}</button>`)
    .join("");
  $("#connectMenu").innerHTML = SOCIALS.map((s) => `<a role="menuitem" ${ext(s.href)}>${s.label} ↗</a>`).join("");
}

/* ============================== WINDOWS ==============================
   wins: Map of appId → { el, minimized, prevRect, onBack }
   The same window element works on every device: on mac it's a floating
   window, on touch devices CSS makes it fill the screen.               */
const wins = new Map();
let zTop = 10;
let cascade = 0;

function frontWindow() {
  let best = null;
  for (const w of wins.values()) if (!w.minimized && (!best || +w.el.style.zIndex > +best.el.style.zIndex)) best = w;
  return best;
}

function openApp(id, from) {
  const app = APPS[id];
  if (!app) return;
  if (app.href) {
    window.open(app.href, "_blank", "noopener");
    return;
  }
  bounceDock(id);

  if (device !== "mac") {
    for (const other of [...wins.keys()]) if (other !== id) closeApp(other, { instant: true });
  }

  let w = wins.get(id);
  if (!w) w = createWindow(id, from);
  if (w.minimized) {
    w.minimized = false;
    w.el.classList.remove("minimized");
  }
  focusWindow(id);
  history.replaceState(null, "", `#${id}`);
}

function createWindow(id, from) {
  const app = APPS[id];
  const el = document.createElement("section");
  el.className = "window";
  el.dataset.app = id;
  el.setAttribute("role", "dialog");
  el.setAttribute("aria-label", app.name);
  el.innerHTML = `
    <header class="titlebar">
      <div class="traffic">
        <button class="tl tl-close" data-win="close" aria-label="Close ${app.name}"></button>
        <button class="tl tl-min" data-win="min" aria-label="Minimize ${app.name}"></button>
        <button class="tl tl-max" data-win="max" aria-label="Zoom ${app.name}"></button>
      </div>
      <button class="nav-back" data-win="back">${svg('<path d="m15 5-7 7 7 7"/>')}<span>Home</span></button>
      <h2 class="win-title">${app.name}</h2>
    </header>
    <div class="win-body"></div>`;

  // Default macOS size & position (cascading so windows don't fully overlap).
  const [w0, h0] = app.size;
  const width = Math.min(w0, innerWidth - 80);
  const height = Math.min(h0, innerHeight - 140);
  const left = Math.max(20, Math.min((innerWidth - width) / 2 - 140 + cascade * 34, innerWidth - width - 20));
  const top = Math.max(40, Math.min(60 + cascade * 30, innerHeight - height - 90));
  cascade = (cascade + 1) % 8;
  Object.assign(el.style, { left: `${left}px`, top: `${top}px`, width: `${width}px`, height: `${height}px` });

  // Touch devices: the app "zooms out" of the icon you tapped.
  if (from) {
    const r = from.getBoundingClientRect();
    el.style.setProperty("--ox", `${r.left + r.width / 2}px`);
    el.style.setProperty("--oy", `${r.top + r.height / 2}px`);
  }

  const w = { el, minimized: false, prevRect: null, onBack: null };
  wins.set(id, w);
  $("#windows").append(el);
  app.render($(".win-body", el), w);

  el.classList.add("opening");
  setTimeout(() => el.classList.remove("opening"), 400);

  el.addEventListener("pointerdown", () => focusWindow(id));
  $(".titlebar", el).addEventListener("pointerdown", (e) => startDrag(e, id));
  $(".titlebar", el).addEventListener("dblclick", (e) => !e.target.closest("button") && toggleMaximize(id));
  return w;
}

function focusWindow(id) {
  const w = wins.get(id);
  if (!w) return;
  w.el.style.zIndex = ++zTop;
  $$(".window").forEach((el) => el.classList.toggle("focused", el === w.el));
  updateChrome();
}

function closeApp(id, { instant = false } = {}) {
  const w = wins.get(id);
  if (!w) return;
  wins.delete(id);
  const el = w.el;
  if (instant || reducedMotion()) el.remove();
  else {
    el.classList.add("closing");
    setTimeout(() => el.remove(), 260);
  }
  const front = frontWindow();
  if (front) focusWindow(front.el.dataset.app);
  if (!wins.size) history.replaceState(null, "", location.pathname + location.search);
  updateChrome();
}

function minimizeApp(id) {
  const w = wins.get(id);
  if (!w) return;
  w.minimized = true;
  w.el.classList.add("minimized");
  w.el.classList.remove("focused");
  const front = frontWindow();
  if (front) focusWindow(front.el.dataset.app);
  updateChrome();
}

function toggleMaximize(id) {
  const w = wins.get(id);
  if (!w || device !== "mac") return;
  const s = w.el.style;
  if (w.prevRect) {
    Object.assign(s, w.prevRect);
    w.prevRect = null;
    w.el.classList.remove("maximized");
  } else {
    w.prevRect = { left: s.left, top: s.top, width: s.width, height: s.height };
    Object.assign(s, { left: "8px", top: "36px", width: `${innerWidth - 16}px`, height: `${innerHeight - 36 - 92}px` });
    w.el.classList.add("maximized");
  }
}

function goHome() {
  for (const id of [...wins.keys()]) closeApp(id);
}

/* Drag a window by its title bar (macOS only). Pointer events work for mouse, pen and touch. */
function startDrag(e, id) {
  if (device !== "mac" || e.button !== 0 || e.target.closest("button")) return;
  const w = wins.get(id);
  const el = w.el;
  const startX = e.clientX, startY = e.clientY;
  const startL = el.offsetLeft, startT = el.offsetTop;
  el.classList.add("dragging");
  el.setPointerCapture(e.pointerId);

  const move = (ev) => {
    const left = Math.min(Math.max(startL + ev.clientX - startX, 100 - el.offsetWidth), innerWidth - 100);
    const top = Math.min(Math.max(startT + ev.clientY - startY, 28), innerHeight - 60);
    el.style.left = `${left}px`;
    el.style.top = `${top}px`;
    if (w.prevRect) { w.prevRect = null; el.classList.remove("maximized"); }
  };
  const up = () => {
    el.classList.remove("dragging");
    el.removeEventListener("pointermove", move);
    el.removeEventListener("pointerup", up);
    el.removeEventListener("pointercancel", up);
  };
  el.addEventListener("pointermove", move);
  el.addEventListener("pointerup", up);
  el.addEventListener("pointercancel", up);
}

function setBackLabel(w, text) {
  $(".nav-back span", w.el).textContent = text;
}

/* Keep the menu bar title, dock dots and status bar colour in sync with open windows. */
function updateChrome() {
  const front = frontWindow();
  $("#activeAppName").textContent = front ? APPS[front.el.dataset.app].name : "Thirumal";
  $$(".dock-item").forEach((b) => b.classList.toggle("running", wins.has(b.dataset.open)));
  document.body.classList.toggle("app-open", device !== "mac" && wins.size > 0);
}

function bounceDock(id) {
  if (reducedMotion()) return;
  $$(`.dock-item[data-open="${id}"]`).forEach((b) => {
    b.classList.remove("bounce");
    void b.offsetWidth; // restart the CSS animation
    b.classList.add("bounce");
  });
}

/* ============================== APP: ABOUT ============================== */
function renderAbout(body) {
  body.innerHTML = `
    <div class="page about">
      <img class="about-avatar" src="images/avatar.jpg" alt="Thirumala Reddy" width="112" height="112" />
      <h1>Thirumala Reddy</h1>
      <p class="muted">Full Stack Developer · Backend-focused</p>
      <span class="badge-open">● Open to backend &amp; full stack roles</span>

      <div class="stat-row">
        <div><b>${PROJECTS.length}</b><span>Projects</span></div>
        <div><b>2+</b><span>Years exp.</span></div>
        <div><b>${CERTS.length}</b><span>Certificates</span></div>
      </div>

      <div class="group">
        <div class="row"><span>Location</span><span>📍 Chennai, TN · open to remote</span></div>
        <div class="row"><span>Focus</span><span>APIs, realtime systems &amp; the apps on top of them</span></div>
        <div class="row"><span>Core stack</span><span>Node.js · Express · React · PostgreSQL</span></div>
        <div class="row"><span>Also</span><span>MongoDB · WebSockets · AWS</span></div>
        <div class="row"><span>Off the keyboard</span><span>📚 Books, psychology &amp; the mind</span></div>
      </div>

      <p class="about-blurb">I moved from infra &amp; API work on VR / Unity platforms into product-focused web development. I love building things and helping people.</p>

      <div class="btn-row">
        <button class="btn primary" data-open="messages">Message me</button>
        <a class="btn" ${ext(RESUME)}>Resume ↗</a>
        <button class="btn" data-open="projects">See projects</button>
      </div>
    </div>`;
}

/* ============================== APP: PROJECTS ==============================
   A split view: list on the left, details on the right.
   On phones the list fills the screen and tapping "pushes" the detail view. */
function projectMedia(p) {
  if (p.media.type === "youtube") {
    return `<button class="media yt" data-yt="${p.media.id}" aria-label="Play ${p.title} demo">
              <img src="${p.media.thumb}" alt="" loading="lazy" />
              <span class="play">${svg('<path d="M8 5v14l11-7z" fill="currentColor"/>')}</span>
            </button>`;
  }
  return `<div class="media"><img src="${p.media.src}" alt="${p.title} demo" loading="lazy" /></div>`;
}

function renderProjects(body, w) {
  body.innerHTML = `
    <div class="split">
      <aside class="split-list">
        <h3 class="list-head">All Projects</h3>
        ${PROJECTS.map((p, i) => `
          <button class="list-item" data-project="${i}">
            <img src="${p.media.thumb || p.media.src}" alt="" loading="lazy" />
            <span><b>${p.title}</b><small>${p.subtitle}</small></span>
            ${svg('<path d="m9 6 6 6-6 6"/>', "chev")}
          </button>`).join("")}
      </aside>
      <article class="split-detail" tabindex="-1"></article>
    </div>`;

  const split = $(".split", body);
  const detail = $(".split-detail", body);

  const show = (i, push) => {
    const p = PROJECTS[i];
    $$(".list-item", body).forEach((b) => b.classList.toggle("active", +b.dataset.project === i));
    detail.innerHTML = `
      ${projectMedia(p)}
      <div class="detail-text">
        <p class="kicker">${p.dates}</p>
        <h2>${p.title}</h2>
        <p class="muted">${p.subtitle}</p>
        ${p.caption.map((c) => `<p>${c}</p>`).join("")}
        <div class="chips">${p.tags.map((t) => `<span class="chip">${t}</span>`).join("")}</div>
        <div class="btn-row">${p.links.map((l) => `<a class="btn ${l.primary ? "primary" : ""}" ${ext(l.href)}>${l.label} ↗</a>`).join("")}</div>
      </div>`;
    detail.scrollTop = 0;
    if (push) {
      split.classList.add("show-detail");
      setBackLabel(w, "Projects");
      $(".win-title", w.el).textContent = p.title;
      body.scrollTop = 0;
    }
  };

  body.addEventListener("click", (e) => {
    const item = e.target.closest("[data-project]");
    if (item) show(+item.dataset.project, device === "ios");
    const ytBtn = e.target.closest("[data-yt]");
    if (ytBtn) {
      ytBtn.outerHTML = `<div class="media"><iframe src="https://www.youtube-nocookie.com/embed/${ytBtn.dataset.yt}?autoplay=1&rel=0" title="Project demo" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe></div>`;
    }
  });

  // Back button on phones: first go back to the list, then to the home screen.
  w.onBack = () => {
    if (!split.classList.contains("show-detail")) return false;
    split.classList.remove("show-detail");
    setBackLabel(w, "Home");
    $(".win-title", w.el).textContent = APPS.projects.name;
    return true;
  };

  show(0, false);
}

/* ============================== APP: EXPERIENCE ============================== */
function renderExperience(body) {
  body.innerHTML = `
    <div class="page">
      <h3 class="section-title">Work</h3>
      ${EXPERIENCE.map((x) => `
        <div class="card timeline">
          <p class="kicker">${x.dates}</p>
          <h2>${x.role}</h2>
          <p class="muted">@ ${x.company}</p>
          <ul>${x.points.map((pt) => `<li>${pt}</li>`).join("")}</ul>
          <div class="chips">${x.tags.map((t) => `<span class="chip">${t}</span>`).join("")}</div>
        </div>`).join("")}
      <h3 class="section-title">Education</h3>
      <div class="group">
        ${EDUCATION.map((e) => `<div class="row"><span><b>${e.title}</b><br><small class="muted">${e.place}</small></span><span class="muted">${e.dates}</span></div>`).join("")}
      </div>
      <div class="btn-row"><a class="btn primary" ${ext(RESUME)}>Full resume ↗</a></div>
    </div>`;
}

/* ============================== APP: SKILLS ============================== */
function renderSkills(body) {
  body.innerHTML = `
    <div class="page">
      ${SKILLS.map((s) => `
        <h3 class="section-title">${s.emoji} ${s.group}</h3>
        <div class="card"><div class="chips">${s.items.map((i) => `<span class="chip">${i}</span>`).join("")}</div></div>`).join("")}
    </div>`;
}

/* ============================== APP: CERTIFICATES ============================== */
function renderCerts(body) {
  body.innerHTML = `
    <div class="page">
      <div class="cert-grid">
        ${CERTS.map((c) => `
          <a class="cert" ${ext(c.href)}>
            <img src="${c.logo}" alt="" loading="lazy" />
            <b>${c.title}</b>
            <span class="muted">${c.by} · ${c.year}</span>
            <span class="link">Verify ↗</span>
          </a>`).join("")}
      </div>
    </div>`;
}

/* ============================== APP: MESSAGES ==============================
   A chat-style contact page. Typing a message and pressing send opens
   the visitor's email app with that message pre-filled.               */
function renderMessages(body) {
  body.innerHTML = `
    <div class="chat">
      <div class="chat-head">
        <img src="images/avatar.jpg" alt="" />
        <b>Thirumal</b>
        <small class="muted">Usually replies within a day</small>
      </div>
      <div class="chat-log" aria-live="polite">
        <p class="chat-time">Today</p>
        <div class="bubble in">Hey! 👋 Thanks for stopping by.</div>
        <div class="bubble in">I'm open to backend &amp; full stack roles — 📍 Chennai, happy to work remote.</div>
        <div class="bubble in">Pick wherever you like to chat, or just type below and it'll land in my inbox 📬</div>
        <div class="contact-list">
          ${SOCIALS.map((s) => `<a class="contact" ${ext(s.href)}>${svg(s.icon)}<span><b>${s.label}</b><small>${s.value}</small></span></a>`).join("")}
        </div>
      </div>
      <form class="chat-compose">
        <input type="text" name="msg" placeholder="Message" aria-label="Write a message" autocomplete="off" />
        <button type="submit" aria-label="Send">${svg('<path d="M12 19V5M5 12l7-7 7 7"/>')}</button>
      </form>
    </div>`;

  const log = $(".chat-log", body);
  const add = (cls, text) => {
    const b = document.createElement("div");
    b.className = `bubble ${cls}`;
    b.textContent = text;
    log.append(b);
    log.scrollTop = log.scrollHeight;
  };
  $(".chat-compose", body).addEventListener("submit", (e) => {
    e.preventDefault();
    const input = e.target.msg;
    const text = input.value.trim();
    if (!text) return;
    add("out", text);
    input.value = "";
    setTimeout(() => {
      add("in", "Opening your email app so this reaches me 📬");
      location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Hello from your portfolio")}&body=${encodeURIComponent(text)}`;
    }, 600);
  });
}

/* ============================== APP: TERMINAL ============================== */
function renderTerminal(body) {
  body.innerHTML = `
    <div class="term">
      <div class="term-out"></div>
      <form class="term-line">
        <label class="prompt" for="termInput">thirumal@portfolio ~ %</label>
        <input id="termInput" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="go" />
      </form>
    </div>`;
  const out = $(".term-out", body);
  const input = $("input", body);
  const past = [];
  let hIndex = 0;

  const print = (html, cls = "") => {
    const line = document.createElement("div");
    line.className = cls;
    line.innerHTML = html;
    out.append(line);
    body.scrollTop = body.scrollHeight;
  };
  const appNames = Object.keys(APPS).join(", ");

  const COMMANDS = {
    help: () => `Available commands:
  <b>whoami</b>        who is Thirumal?
  <b>ls</b>            list projects
  <b>skills</b>        tech stack
  <b>experience</b>    work history
  <b>contact</b>       ways to reach me
  <b>open</b> &lt;app&gt;    open an app (${appNames})
  <b>theme</b> [light|dark|auto]
  <b>date</b>, <b>echo</b>, <b>clear</b>, <b>exit</b>`,
    whoami: () => "Thirumala Reddy — backend-focused full stack developer from Chennai.\nNode.js · Express · React · PostgreSQL · WebSockets · AWS",
    ls: () => PROJECTS.map((p) => `<span class="t-dir">${p.title.toLowerCase().replace(/\s+/g, "-")}/</span>  ${p.subtitle}`).join("\n"),
    projects: () => COMMANDS.ls(),
    skills: () => SKILLS.map((s) => `<b>${s.group}</b>: ${s.items.join(", ")}`).join("\n"),
    experience: () => EXPERIENCE.map((x) => `${x.role} @ ${x.company}  (${x.dates})`).join("\n"),
    contact: () => SOCIALS.map((s) => `${s.label.padEnd(12)} <a ${ext(s.href)}>${s.value}</a>`).join("\n"),
    resume: () => { window.open(RESUME, "_blank", "noopener"); return "Opening resume…"; },
    open: (arg) => {
      if (!APPS[arg]) return `open: unknown app "${arg || ""}". Try: ${appNames}`;
      setTimeout(() => openApp(arg), 150);
      return `Opening ${APPS[arg].name}…`;
    },
    theme: (arg) => {
      const mode = ["light", "dark", "auto"].includes(arg) ? arg : currentTheme() === "dark" ? "light" : "dark";
      setTheme(mode);
      return `Theme set to ${mode}.`;
    },
    date: () => new Date().toString(),
    echo: (...args) => args.join(" ").replace(/</g, "&lt;"),
    clear: () => { out.innerHTML = ""; return null; },
    sudo: (...args) => {
      if (args.join(" ") !== "hire-me") return "Nice try 😄 — try <b>sudo hire-me</b>";
      setTimeout(() => openApp("messages"), 400);
      return "🎉 Permission granted. Opening Messages…";
    },
    exit: () => { setTimeout(() => closeApp("terminal"), 200); return "Bye 👋"; },
  };

  print(`Last login: ${new Date().toDateString()} on ttys001\nWelcome! Type <b>help</b> to see what I can do.`, "t-muted");

  $(".term-line", body).addEventListener("submit", (e) => {
    e.preventDefault();
    const raw = input.value.trim();
    input.value = "";
    print(`<span class="prompt">thirumal@portfolio ~ %</span> ${raw.replace(/</g, "&lt;")}`);
    if (!raw) return;
    past.push(raw);
    hIndex = past.length;
    const [cmd, ...args] = raw.split(/\s+/);
    const fn = COMMANDS[cmd.toLowerCase()];
    const result = fn ? fn(...args) : `zsh: command not found: ${cmd.replace(/</g, "&lt;")} — type <b>help</b>`;
    if (result) print(result);
  });

  // ↑ / ↓ cycle through previous commands, like a real shell.
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp" && hIndex > 0) hIndex--;
    else if (e.key === "ArrowDown" && hIndex < past.length) hIndex++;
    else return;
    input.value = past[hIndex] ?? "";
    e.preventDefault();
  });
  body.addEventListener("click", () => getSelection().isCollapsed && input.focus());
  if (device === "mac") setTimeout(() => input.focus(), 50);
}

/* ============================== APP: SETTINGS ============================== */
function renderSettings(body) {
  const saved = store.get("theme") || "auto";
  const wp = document.documentElement.dataset.wallpaper || "sonoma";
  body.innerHTML = `
    <div class="page settings">
      <div class="group">
        <div class="row profile-row">
          <img src="images/avatar.jpg" alt="" />
          <span><b>Thirumala Reddy</b><br><small class="muted">Portfolio · Settings</small></span>
        </div>
      </div>

      <h3 class="section-title">Appearance</h3>
      <div class="segmented" role="radiogroup" aria-label="Appearance">
        ${["light", "dark", "auto"].map((m) => `<button role="radio" data-theme-opt="${m}" aria-checked="${m === saved}">${m[0].toUpperCase() + m.slice(1)}</button>`).join("")}
      </div>

      <h3 class="section-title">Wallpaper</h3>
      <div class="wp-row" role="radiogroup" aria-label="Wallpaper">
        ${WALLPAPERS.map((w) => `<button class="wp-option" role="radio" data-wp="${w.id}" aria-checked="${w.id === wp}"><span class="wp-swatch" data-wallpaper="${w.id}"></span>${w.name}</button>`).join("")}
      </div>

      <h3 class="section-title">About this portfolio</h3>
      <div class="group">
        <div class="row"><span>Layout</span><span data-device-label>${DEVICE_LABEL[device]}</span></div>
        <div class="row"><span>Built with</span><span>Plain HTML, CSS &amp; JavaScript</span></div>
        <a class="row" ${ext("https://github.com/thirumal-231/Thirumal231")}><span>Source code</span><span class="link">GitHub ↗</span></a>
      </div>
      <p class="muted small">Tip: resize your browser window to see the laptop, tablet and phone versions.</p>
    </div>`;

  body.addEventListener("click", (e) => {
    const t = e.target.closest("[data-theme-opt]");
    if (t) setTheme(t.dataset.themeOpt);
    const w = e.target.closest("[data-wp]");
    if (w) setWallpaper(w.dataset.wp);
  });
}

/* ============================== GLOBAL EVENTS ============================== */
document.addEventListener("click", (e) => {
  // Menu bar dropdowns
  const menuBtn = e.target.closest(".menu-btn");
  $$(".menu.open").forEach((m) => m !== menuBtn?.parentElement && closeMenu(m));
  if (menuBtn) {
    const menu = menuBtn.parentElement;
    menu.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", menu.classList.contains("open"));
    return;
  }
  if (e.target.closest(".menu-list")) $$(".menu.open").forEach(closeMenu);

  // Anything with data-open="appId" opens that app
  const opener = e.target.closest("[data-open]");
  if (opener) {
    const id = opener.dataset.open;
    // Clicking a dock icon of a focused window on mac minimizes it, like the real thing.
    const w = wins.get(id);
    if (device === "mac" && opener.classList.contains("dock-item") && w && !w.minimized && w === frontWindow()) minimizeApp(id);
    else openApp(id, opener.closest(".grid-app, .dock-item, .widget"));
    return;
  }

  // Window buttons
  const winBtn = e.target.closest("[data-win]");
  if (winBtn) {
    const id = winBtn.closest(".window").dataset.app;
    const w = wins.get(id);
    const action = winBtn.dataset.win;
    if (action === "close") closeApp(id);
    if (action === "min") minimizeApp(id);
    if (action === "max") toggleMaximize(id);
    if (action === "back" && !(w.onBack && w.onBack())) goHome();
    return;
  }

  const act = e.target.closest("[data-action]")?.dataset.action;
  if (act === "toggle-theme") setTheme(currentTheme() === "dark" ? "light" : "dark");
  if (act === "close-all") goHome();

  // Desktop icons: click selects, double-click (or Enter) opens
  const desk = e.target.closest(".desk-icon");
  $$(".desk-icon").forEach((d) => d.classList.toggle("selected", d === desk));
});

document.addEventListener("dblclick", (e) => {
  const desk = e.target.closest(".desk-icon");
  if (desk) openApp(desk.dataset.desk);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && e.target.matches(".desk-icon")) openApp(e.target.dataset.desk);
  if (e.key === "Escape") {
    if ($(".menu.open")) return $$(".menu.open").forEach(closeMenu);
    const front = frontWindow();
    if (!front) return;
    const id = front.el.dataset.app;
    if (device === "mac") closeApp(id);
    else if (!(front.onBack && front.onBack())) goHome();
  }
});

function closeMenu(m) {
  m.classList.remove("open");
  $(".menu-btn", m).setAttribute("aria-expanded", "false");
}

// Home indicator (the bar at the bottom on iPad/iPhone): tap it to go home.
$("#homeIndicator").addEventListener("click", goHome);

/* ============================== START ============================== */
renderMenus();
applyDevice();
tickClock();
setInterval(tickClock, 15000);
syncThemeColor();
addEventListener("resize", applyDevice);
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", syncThemeColor);

// Open an app from the URL (e.g. yoursite.com/#projects), or About on laptops.
const fromHash = location.hash.slice(1);
if (APPS[fromHash] && !APPS[fromHash].href) openApp(fromHash);
else if (device === "mac") openApp("about");

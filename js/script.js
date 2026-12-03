/* ================= data ================= */
const RESUME = "https://docs.google.com/document/d/1CYB0zvuk7xomRb77S1RDyZBhJagk4_tEqp1qv1VP0u4/edit?usp=sharing";
const EMAIL = "isireddy.tr@gmail.com";

const yt = (id) => ({ type: "youtube", id, thumb: `https://i.ytimg.com/vi/${id}/hqdefault.jpg` });

const PROJECTS = [
  {
    slug: "tru-kanban",
    title: "Tru Kanban — realtime collaborative board",
    short: "Tru Kanban",
    dates: "Jan 2026 – Feb 2026",
    media: yt("ckxhCyL6JTw"),
    caption: [
      "Full-stack Kanban app with drag-and-drop boards and optimistic TanStack Query updates for a snappy UI.",
      "Socket.io lets you invite friends and collaborate on the same board in real time.",
      "Gemini AI helps correct or write your tasks for you.",
    ],
    tags: ["Node.js", "Express", "PostgreSQL", "DrizzleORM", "Socket.io", "React", "TanStackQuery", "DnDKit", "GeminiAI", "TailwindCSS"],
    links: [
      { label: "Watch demo", href: "https://youtu.be/ckxhCyL6JTw", primary: true },
      { label: "Source", href: "https://github.com/thirumal-231/collaborative-kanban-be" },
    ],
  },
  {
    slug: "natours",
    title: "Natours — tour booking platform",
    short: "Natours",
    dates: "Jun 2025 – Jul 2025",
    media: yt("1rJR_dsgbL4"),
    caption: [
      "Full-stack tour booking platform built on Node.js & Express following MVC, with Stripe payments for online checkout.",
      "Responsive React front end: React Query for server state, Redux Toolkit for client state, React Router for navigation.",
    ],
    tags: ["Node.js", "Express", "MongoDB", "Stripe", "React", "ReduxToolkit", "ReactQuery", "TailwindCSS"],
    links: [
      { label: "Live site", href: "https://natours.trustudios.in/", primary: true },
      { label: "Source", href: "https://github.com/thirumal-231/Natours" },
    ],
  },
  {
    slug: "pomodoro",
    title: "Tru Pomodoro — focus timer",
    short: "Pomodoro",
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
    slug: "tru-do",
    title: "Tru Do — my first CRUD app",
    short: "Tru Do",
    dates: "Side project",
    media: { type: "image", src: "images/tru-do.gif" },
    caption: [
      "🎉 My first fully working CRUD app: create, read, update and delete todos.",
      "🗂️ MongoDB for storage, 🌐 server-side rendering with EJS.",
    ],
    tags: ["Node.js", "Express", "MongoDB", "EJS", "TailwindCSS"],
    links: [{ label: "Source", href: "https://github.com/thirumal-231/Tru-Do", primary: true }],
  },
  {
    slug: "qr-generator",
    title: "QR code generator",
    short: "QR Generator",
    dates: "Side project",
    media: { type: "image", src: "images/qrcodegenerator.gif" },
    caption: [
      "🏗️ A small Express app that turns any URL into a downloadable PNG QR code.",
      "📦 Built with the qr-image package and EJS templates.",
    ],
    tags: ["Node.js", "Express", "EJS", "qr-image"],
    links: [{ label: "Source", href: "https://github.com/thirumal-231/qr-code-generator", primary: true }],
  },
  {
    slug: "hire-me",
    title: "Open to backend & full stack roles",
    short: "Let's work together",
    dates: "Pinned",
    media: { type: "text", bg: "linear-gradient(135deg,#833ab4,#fd1d1d 55%,#fcb045)", big: "💼", line: "Open to work", sub: "Backend · Full Stack" },
    caption: [
      "2+ years shipping production REST APIs & WebSocket services in Node.js.",
      "Comfortable across relational and document databases, React front ends and AWS deployment.",
      "If you're hiring, I'd love to chat 👇",
    ],
    tags: ["OpenToWork", "Backend", "FullStack", "NodeJS"],
    links: [
      { label: "Message me", action: "message", primary: true },
      { label: "Resume", href: RESUME },
    ],
  },
];

const CERTS = [
  { title: "Claude Code in Action", by: "Anthropic", year: "2026", logo: "images/certs/anthropic.jpg", href: "https://verify.skilljar.com/c/8kmkaetdoucr" },
  { title: "Become A Prompt Engineer", by: "Educative", year: "2025", logo: "images/certs/educative.jpeg", href: "https://www.educative.io/verify-certificate/nZp3lECrqy4PWv9nDsPDl0NxlGnWsQ" },
  { title: "Career Essentials in GitHub", by: "LinkedIn Learning", year: "2025", logo: "images/certs/github.png", href: "https://www.linkedin.com/learning/certificates/3f96825f9cc5acf280d2cef1064d95b39c0068971f184f552ef0571bba815921" },
  { title: "Career Essentials in Generative AI", by: "LinkedIn Learning", year: "2025", logo: "images/certs/microsoft.png", href: "https://www.linkedin.com/learning/certificates/a1b5204c18b53ca22c3727de2084766a66a0d7079225b3cae634e7d6b6820fd2" },
];

const SOCIALS = [
  { label: "Email me", href: `mailto:${EMAIL}`, icon: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>' },
  { label: "WhatsApp", href: "https://wa.me/919182037368?text=Hey%20Thirumal", icon: '<path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-1.8-1.8l.8-1-1-2z"/>' },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/thirumala231/", icon: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>' },
  { label: "GitHub", href: "https://github.com/thirumal-231", icon: '<path d="M9 19c-4 1.5-4-2-6-2.5m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.6 11.6 0 0 0-6 0C6.8 2.3 5.8 2.6 5.8 2.6a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4.4 9c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>' },
  { label: "X (Twitter)", href: "https://x.com/thirumal_0231", icon: '<path d="M4 4l16 16M20 4 4 20"/>' },
];

const STORIES = {
  about: {
    label: "About", emoji: "👋",
    slides: [
      { t: "t2", html: `<img class="story-avatar" src="images/avatar.jpg" alt=""><span class="kicker">Hey there</span><h2>I'm Thirumala Reddy</h2><p>Backend-focused full stack developer from Chennai. I love building things and helping people.</p>` },
      { t: "t1", html: `<span class="kicker">What I do</span><h2>APIs, realtime systems & the apps on top of them</h2><p>Moved from infra & API work on VR / Unity platforms into product-focused web development.</p>` },
      { t: "t3", html: `<span class="kicker">Off the keyboard</span><h2>📚 Books, psychology & the mind</h2><p>Always curious about why people think the way they do.</p><a class="cta" href="${RESUME}" target="_blank" rel="noopener">Read my resume →</a>` },
    ],
  },
  experience: {
    label: "Work", emoji: "💼",
    slides: [
      { html: `<span class="kicker">Aug 2024 – Present · Remote</span><h2>Associate Developer<br>@ Novac Technology Solutions</h2><p>Designed backend systems that store and serve 3D asset data through REST APIs, consumed by a Unity VR client — a customer-support training platform for Punjab National Bank.</p>` },
      { t: "t1", html: `<span class="kicker">Novac · Realtime</span><h2>WebSockets & TTS</h2><p>Built and deployed REST APIs and WebSocket services in Node.js for realtime data sync and third-party Text-to-Speech integration, used by bank employees in an enterprise VR training app.</p><div class="chips"><span class="chip">Node.js</span><span class="chip">REST</span><span class="chip">WebSockets</span><span class="chip">Unity</span></div>` },
    ],
  },
  education: {
    label: "Education", emoji: "🎓",
    slides: [
      { t: "t2", html: `<span class="kicker">2019 – 2023</span><h2>B.Tech, Mechanical</h2><p>RGUKT Ongole</p>` },
      { t: "t4", html: `<span class="kicker">2017 – 2019</span><h2>Pre-University Course</h2><p>RGUKT Ongole</p>` },
    ],
  },
  skills: {
    label: "Stack", emoji: "🛠️",
    slides: [
      ["Backend & Databases", ["Node.js", "Express.js", "PostgreSQL", "MongoDB", "Mongoose", "Drizzle ORM", "WebSockets"], "t1"],
      ["Frontend", ["React", "Redux Toolkit", "React Query", "Tailwind CSS"], "t2"],
      ["Languages", ["JavaScript", "Python", "Java", "C#", "SQL"], "t4"],
      ["Cloud, DevOps & Tools", ["AWS", "Docker", "Vercel", "Netlify", "Jest", "Postman", "Git", "JIRA"], "t3"],
      ["AI & LLM tools", ["Claude", "Gemini", "Cursor", "Ollama"], ""],
    ].map(([k, list, t]) => ({ t, html: `<span class="kicker">Skills</span><h2>${k}</h2><div class="chips">${list.map((s) => `<span class="chip">${s}</span>`).join("")}</div>` })),
  },
  certs: {
    label: "Certs", emoji: "🏅",
    slides: CERTS.map((c, i) => ({ t: ["t4", "t2", "t1", "t3"][i], html: `<span class="kicker">${c.by} · ${c.year}</span><h2>${c.title}</h2><a class="cta" href="${c.href}" target="_blank" rel="noopener">Verify →</a>` })),
  },
  contact: {
    label: "Contact", emoji: "💬",
    slides: [
      { t: "t3", html: `<span class="kicker">Slide into my DMs</span><h2>Let's build something together</h2><p>📍 Chennai, TN — open to remote</p><button class="cta" data-action="message">Message me</button>` },
    ],
  },
};

/* ================= helpers ================= */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};
const HEART = '<path d="M12 20s-7.5-4.6-9.2-9.2C1.6 7.4 4 4 7.3 4c2 0 3.6 1.1 4.7 2.7C13.1 5.1 14.7 4 16.7 4 20 4 22.4 7.4 21.2 10.8 19.5 15.4 12 20 12 20z"/>';
const PLAY = '<path d="M7 4v16l13-8z" fill="currentColor"/>';
const REEL = '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M3 8h18M8 3l3 5M14 3l3 5M10 11.5v6l5-3z"/>';
const svg = (p) => `<svg viewBox="0 0 24 24">${p}</svg>`;

let toastTimer;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 1800);
}

/* ================= theme ================= */
function currentTheme() {
  const set = document.documentElement.dataset.theme;
  if (set) return set;
  return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}
function syncThemeColor() {
  $('meta[name="theme-color"]').content = currentTheme() === "dark" ? "#000000" : "#ffffff";
}
$$(".theme-toggle").forEach((b) =>
  b.addEventListener("click", () => {
    const next = currentTheme() === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch {}
    syncThemeColor();
  })
);
syncThemeColor();

/* ================= highlights ================= */
$("#highlights").innerHTML = Object.entries(STORIES)
  .map(([k, s]) => `<button class="hl" data-story="${k}"><span class="hl-ring"><span>${s.emoji}</span></span><b>${s.label}</b></button>`)
  .join("");

/* ================= grid / tabs ================= */
const likes = store.get("likes", {});
let activeTab = "posts";
let modalList = PROJECTS;

function mediaThumb(p) {
  if (p.media.type === "text")
    return `<div class="tile-text" style="background:${p.media.bg}"><span class="big">${p.media.big}</span><h3>${p.media.line}</h3><p>${p.media.sub}</p></div>`;
  const src = p.media.thumb || p.media.src;
  return `<img src="${src}" alt="${p.short} preview" loading="lazy">`;
}

function renderGrid(tab) {
  activeTab = tab;
  const feed = $("#feed");
  let html = "";
  if (tab === "posts") {
    modalList = PROJECTS;
    html = PROJECTS.map((p, i) => tile(p, i)).join("");
  } else if (tab === "reels") {
    modalList = PROJECTS.filter((p) => p.media.type !== "text");
    html = modalList.map((p, i) => tile(p, i, true)).join("");
  } else {
    html = CERTS.map(
      (c) => `<a class="tile" href="${c.href}" target="_blank" rel="noopener" aria-label="${c.title} — verify certificate">
        <div class="tile-text" style="background:#fff;color:#111"><img src="${c.logo}" alt="" style="width:42%;height:auto;object-fit:contain;border-radius:8px"><h3>${c.title}</h3><p>${c.by} · ${c.year}</p></div>
        <div class="tile-overlay"><h3>Verify ↗</h3></div></a>`
    ).join("");
  }
  feed.className = "grid";
  feed.innerHTML = html;
  $$(".tab").forEach((t) => {
    const on = t.dataset.tab === tab;
    t.classList.toggle("active", on);
    t.setAttribute("aria-selected", on);
  });
  $$(".sidenav .nav-item[data-tab]").forEach((n) => n.classList.toggle("active", n.dataset.tab === tab));
}

function tile(p, i, reel = false) {
  const liked = likes[p.slug];
  const isVideo = p.media.type === "youtube";
  const badge = isVideo || reel ? svg(isVideo ? REEL : PLAY) : "";
  return `<button class="tile${reel ? " reel" : ""}" data-i="${i}" aria-label="Open ${p.short}">
    ${mediaThumb(p)}
    ${badge ? `<span class="badge">${badge}</span>` : ""}
    <div class="tile-overlay"><h3>${p.short}</h3><div class="meta"><span>${svg(HEART)} ${liked ? 1 : 0}</span><span>${p.tags.length} tags</span></div></div>
  </button>`;
}

$$(".tab").forEach((t) => t.addEventListener("click", () => renderGrid(t.dataset.tab)));
$$("[data-tab]:not(.tab)").forEach((a) => a.addEventListener("click", () => renderGrid(a.dataset.tab)));

$("#feed").addEventListener("click", (e) => {
  const t = e.target.closest("button.tile");
  if (t) openPost(+t.dataset.i);
});

$("#postCount").textContent = PROJECTS.length - 1;
$$(".postCountM").forEach((el) => (el.textContent = PROJECTS.length - 1));
$("#year").textContent = new Date().getFullYear();

/* ================= post modal ================= */
const modal = $("#postModal");
let current = 0;
let lastFocus = null;

function openPost(i, push = true) {
  current = (i + modalList.length) % modalList.length;
  const p = modalList[current];
  const m = $("#postMedia");
  if (p.media.type === "youtube") {
    m.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${p.media.id}?autoplay=1&mute=1&rel=0" title="${p.short} demo" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
  } else {
    m.innerHTML = mediaThumb(p);
  }
  $("#postTitle").textContent = p.title;
  $("#postDates").textContent = p.dates;
  $("#postCaption").innerHTML = `<ul>${p.caption.map((c) => `<li>${c}</li>`).join("")}</ul>`;
  $("#postTags").textContent = p.tags.map((t) => "#" + t.replace(/[^\w]/g, "")).join(" ");
  $("#postLinks").innerHTML = p.links
    .map((l) =>
      l.action
        ? `<button class="btn${l.primary ? " btn-primary" : ""}" data-action="${l.action}">${l.label}</button>`
        : `<a class="btn${l.primary ? " btn-primary" : ""}" href="${l.href}" target="_blank" rel="noopener">${l.label} ↗</a>`
    )
    .join("");
  syncLike(p);
  if (modal.hidden) lastFocus = document.activeElement;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  $(".modal-close", modal).focus({ preventScroll: true });
  if (push) history.replaceState(null, "", "#p/" + p.slug);
}

function closePost() {
  if (modal.hidden) return;
  modal.hidden = true;
  $("#postMedia").innerHTML = "";
  document.body.style.overflow = "";
  history.replaceState(null, "", location.pathname);
  lastFocus?.focus?.({ preventScroll: true });
}

function syncLike(p) {
  const on = !!likes[p.slug];
  const b = $(".like-btn");
  b.classList.toggle("liked", on);
  b.setAttribute("aria-pressed", on);
  $("#likeCount").textContent = on ? "Liked by you ❤️" : "Be the first to like this";
}

function toggleLike(forceOn = false) {
  const p = modalList[current];
  likes[p.slug] = forceOn ? true : !likes[p.slug];
  if (!likes[p.slug]) delete likes[p.slug];
  store.set("likes", likes);
  syncLike(p);
  const b = $(".like-btn");
  b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump");
  if (activeTab !== "tagged") renderGrid(activeTab);
}

function bigHeart() {
  const h = $("#bigHeart");
  h.classList.remove("go"); void h.offsetWidth; h.classList.add("go");
}

$(".like-btn").addEventListener("click", () => toggleLike());
$("#postMedia").addEventListener("dblclick", () => { toggleLike(true); bigHeart(); });
$(".share-btn").addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(location.href); toast("Link copied"); }
  catch { toast(location.href); }
});
$(".modal-close").addEventListener("click", closePost);
$(".modal-nav.prev").addEventListener("click", () => openPost(current - 1));
$(".modal-nav.next").addEventListener("click", () => openPost(current + 1));
modal.addEventListener("click", (e) => { if (e.target === modal) closePost(); });

/* ================= stories ================= */
const storyEl = $("#story");
const DURATION = 5500;
let story = null; // { key, i, start, elapsed, raf, paused }

function openStory(key) {
  closeSheet();
  if (!STORIES[key]) return;
  if (!story) lastFocus = document.activeElement;
  story = { key, i: 0, elapsed: 0, paused: false };
  storyEl.hidden = false;
  document.body.style.overflow = "hidden";
  $("#storyBars").innerHTML = STORIES[key].slides.map(() => "<span><i></i></span>").join("");
  $("#storyLabel").textContent = STORIES[key].label;
  showSlide(0);
  $(".story-close").focus({ preventScroll: true });
  if (key === "about") $(".avatar-ring").classList.add("seen");
}

function showSlide(i) {
  const s = STORIES[story.key];
  if (i < 0) i = 0;
  if (i >= s.slides.length) {
    // auto-continue to the next highlight
    const keys = Object.keys(STORIES);
    const next = keys[keys.indexOf(story.key) + 1];
    return next ? openStory(next) : closeStory();
  }
  story.i = i;
  story.elapsed = 0;
  story.start = performance.now();
  const slide = s.slides[i];
  $(".story-frame").className = "story-frame " + (slide.t || "");
  $("#storyContent").innerHTML = slide.html;
  $$("#storyBars span").forEach((b, j) => {
    b.classList.toggle("done", j < i);
    b.firstChild.style.width = j < i ? "100%" : "0";
  });
  cancelAnimationFrame(story.raf);
  tick();
}

function tick() {
  if (!story) return;
  const now = performance.now();
  if (story.paused) story.start = now - story.elapsed;
  story.elapsed = now - story.start;
  const pct = Math.min(1, story.elapsed / DURATION);
  const bar = $$("#storyBars i")[story.i];
  if (bar) bar.style.width = pct * 100 + "%";
  if (pct >= 1) return showSlide(story.i + 1);
  story.raf = requestAnimationFrame(tick);
}

function closeStory() {
  if (!story) return;
  cancelAnimationFrame(story.raf);
  story = null;
  storyEl.hidden = true;
  document.body.style.overflow = modal.hidden ? "" : "hidden";
  lastFocus?.focus?.({ preventScroll: true });
}

$(".story-tap.left").addEventListener("click", () => showSlide(story.i - 1));
$(".story-tap.right").addEventListener("click", () => showSlide(story.i + 1));
$(".story-close").addEventListener("click", closeStory);
storyEl.addEventListener("click", (e) => { if (e.target === storyEl) closeStory(); });
// hold to pause
const frame = $(".story-frame");
["pointerdown"].forEach((ev) => frame.addEventListener(ev, (e) => { if (story && !e.target.closest("a,button:not(.story-tap)")) story.paused = true; }));
["pointerup", "pointerleave", "pointercancel"].forEach((ev) => frame.addEventListener(ev, () => { if (story) story.paused = false; }));

/* ================= message sheet ================= */
const sheet = $("#sheet");
$("#sheetLinks").innerHTML = SOCIALS.map((s) => `<a href="${s.href}" target="_blank" rel="noopener">${svg(s.icon)}${s.label}</a>`).join("");
function openSheet() {
  closeStory();
  lastFocus = document.activeElement;
  sheet.hidden = false;
  $("#sheetLinks a").focus({ preventScroll: true });
}
function closeSheet() {
  if (sheet.hidden) return;
  sheet.hidden = true;
  lastFocus?.focus?.({ preventScroll: true });
}
$(".sheet-cancel").addEventListener("click", closeSheet);
sheet.addEventListener("click", (e) => { if (e.target === sheet) closeSheet(); });

/* ================= global delegation & keys ================= */
document.addEventListener("click", (e) => {
  const s = e.target.closest("[data-story]");
  if (s) { e.preventDefault(); openStory(s.dataset.story); return; }
  const a = e.target.closest('[data-action="message"]');
  if (a) { e.preventDefault(); openSheet(); }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") { if (!sheet.hidden) closeSheet(); else if (story) closeStory(); else closePost(); }
  if (story) {
    if (e.key === "ArrowRight") showSlide(story.i + 1);
    if (e.key === "ArrowLeft") showSlide(story.i - 1);
  } else if (!modal.hidden) {
    if (e.key === "ArrowRight") openPost(current + 1);
    if (e.key === "ArrowLeft") openPost(current - 1);
  }
});

// mobile swipe between posts
let touchX = null;
modal.addEventListener("touchstart", (e) => (touchX = e.touches[0].clientX), { passive: true });
modal.addEventListener("touchend", (e) => {
  if (touchX == null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 70) openPost(current + (dx < 0 ? 1 : -1));
  touchX = null;
});

/* ================= init ================= */
renderGrid("posts");
const deep = location.hash.match(/^#p\/(.+)/);
if (deep) {
  const i = PROJECTS.findIndex((p) => p.slug === deep[1]);
  if (i >= 0) openPost(i, false);
}

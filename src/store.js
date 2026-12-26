import { create } from "zustand";
import { APPS, FILE_WINDOWS } from "./data/apps";

export const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Device ----------
   A mouse and ≥1024px → mac. Otherwise ≥640px → ipad, smaller → ios. */
export function detectDevice() {
  const mouse = matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (innerWidth >= 1024 && mouse) return "mac";
  return innerWidth >= 640 ? "ipad" : "ios";
}

/* ---------- Windows ----------
   wins: { [id]: { id, app, file, x, y, w, h, z, minimized, maximized, closing, origin, run } }
   A closing window stays here until its animation finishes, then removes itself. */
const MENU_H = 28;
let zTop = 10;
let cascade = 0;

const clamp = (n, lo, hi) => Math.max(lo, Math.min(n, hi));
const isOpen = (w) => w && !w.closing;

export function frontOf(wins) {
  let best = null;
  for (const w of Object.values(wins)) if (!w.closing && !w.minimized && (!best || w.z > best.z)) best = w;
  return best;
}

function placeWindow([w0, h0]) {
  const w = Math.min(w0, innerWidth - 80);
  const h = Math.min(h0, innerHeight - 140);
  const x = clamp((innerWidth - w) / 2 - 100 + cascade * 34, 20, innerWidth - w - 20);
  const y = clamp(56 + cascade * 30, 40, Math.max(40, innerHeight - h - 90));
  cascade = (cascade + 1) % 7;
  return { x, y, w, h };
}

export const useOS = create((set, get) => {
  const patch = (id, changes) =>
    set((s) => (s.wins[id] ? { wins: { ...s.wins, [id]: { ...s.wins[id], ...changes } } } : s));

  const show = (id, base, origin, extra) => {
    set((s) => {
      const old = s.wins[id];
      const win = old
        ? { ...old, minimized: false, closing: false, z: ++zTop, ...extra }
        : { id, ...base, ...placeWindow(base.size), z: ++zTop, minimized: false, maximized: false, closing: false, origin, ...extra };
      // Phones and tablets show one app at a time; files stack on top of Projects.
      const keep = s.device === "mac" || base.file ? s.wins : {};
      return { wins: { ...keep, [id]: win } };
    });
  };

  return {
    device: detectDevice(),
    wins: {},
    folder: null, // project folder open in Finder (null = all projects)

    setDevice(device) {
      const { wins } = get();
      const front = frontOf(wins);
      set({ device, ...(device !== "mac" && { wins: front ? { [front.id]: front } : {} }) });
    },

    open(id, origin, run) {
      const app = APPS[id];
      if (!app) return;
      if (app.href) return void window.open(app.href, "_blank", "noopener");
      if (app.alias) return get().open(app.alias, origin, app.run);
      show(id, { app: id, size: app.size }, origin, run ? { run: { cmd: run, n: Date.now() } } : {});
    },
    openFolder(projectId, origin) {
      set({ folder: projectId });
      get().open("projects", origin);
    },
    openFile(file, origin) {
      if (file.kind === "link") return void window.open(file.href, "_blank", "noopener");
      show(`file:${file.id}`, { app: "projects", file, size: FILE_WINDOWS[file.kind].size }, origin);
    },

    focus(id) {
      const { wins } = get();
      if (isOpen(wins[id]) && frontOf(wins)?.id !== id) patch(id, { z: ++zTop });
    },
    close: (id) => patch(id, { closing: true }),
    remove: (id) =>
      set((s) => {
        if (!s.wins[id]?.closing) return s; // reopened mid-animation
        const { [id]: _, ...wins } = s.wins;
        return { wins };
      }),
    closeAll: () => set((s) => ({ wins: Object.fromEntries(Object.entries(s.wins).map(([k, w]) => [k, { ...w, closing: true }])) })),
    minimize: (id) => patch(id, { minimized: true }),
    toggleMax: (id) => patch(id, { maximized: !get().wins[id]?.maximized }),
    setRect: (id, rect) => patch(id, { ...rect, maximized: false }),

    // Dock click, like the real thing: restore, bring forward, or minimize.
    dockClick(id, origin) {
      const s = get();
      const mine = Object.values(s.wins).filter((w) => w.app === id && isOpen(w));
      const hidden = mine.filter((w) => w.minimized);
      const front = frontOf(s.wins);
      if (hidden.length) return hidden.sort((a, b) => a.z - b.z).forEach((w) => patch(w.id, { minimized: false, z: ++zTop }));
      if (front?.app === id) return s.minimize(front.id);
      if (mine.length) return mine.sort((a, b) => a.z - b.z).forEach((w) => s.focus(w.id));
      s.open(id, origin);
    },

    // Back button and Escape on phones and tablets.
    back() {
      const s = get();
      const front = frontOf(s.wins);
      if (!front) return;
      if (front.file) {
        s.close(front.id);
        if (!isOpen(s.wins.projects)) s.open("projects");
      } else if (front.app === "projects" && s.folder) set({ folder: null });
      else s.closeAll();
    },

    // Keep windows reachable when the browser gets smaller.
    fitToScreen: () =>
      set((s) => ({
        wins: Object.fromEntries(
          Object.entries(s.wins).map(([k, w]) => {
            const width = Math.min(w.w, innerWidth - 20);
            const height = Math.min(w.h, innerHeight - 60);
            return [k, { ...w, w: width, h: height, x: clamp(w.x, 100 - width, innerWidth - 100), y: clamp(w.y, MENU_H, innerHeight - 100) }];
          })
        ),
      })),
  };
});

/* ---------- Theme & wallpaper (saved in the browser) ---------- */
const saved = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
const save = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch { /* private mode */ } };
const systemDark = matchMedia("(prefers-color-scheme: dark)");

export const usePrefs = create((set) => ({
  theme: ["light", "dark"].includes(saved("theme")) ? saved("theme") : "auto",
  wallpaper: ["sonoma", "ocean", "dusk"].includes(saved("wallpaper")) ? saved("wallpaper") : "sonoma",
  systemDark: systemDark.matches,
  setTheme(theme) {
    save("theme", theme === "auto" ? null : theme);
    set({ theme });
  },
  setWallpaper(wallpaper) {
    save("wallpaper", wallpaper);
    set({ wallpaper });
  },
}));
systemDark.addEventListener("change", (e) => usePrefs.setState({ systemDark: e.matches }));

export const isDark = (s) => (s.theme === "auto" ? s.systemDark : s.theme === "dark");
export const toggleTheme = () => {
  const s = usePrefs.getState();
  s.setTheme(isDark(s) ? "light" : "dark");
};

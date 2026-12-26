import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { APPS } from "../data/apps";
import { PROJECTS } from "../data/content";
import { reducedMotion, useOS } from "../store";
import { Glyph } from "./icons";
import About from "../apps/About";
import Finder from "../apps/Finder";
import Experience from "../apps/Experience";
import Certs from "../apps/Certs";
import Messages from "../apps/Messages";
import Terminal from "../apps/Terminal";
import Settings from "../apps/Settings";
import Resume from "../apps/Resume";
import { MediaFile, TextFile } from "../apps/Files";

const VIEWS = { about: About, projects: Finder, experience: Experience, certs: Certs, messages: Messages, terminal: Terminal, settings: Settings, resume: Resume };
const FILE_VIEWS = { text: TextFile, media: MediaFile };

const MIN_W = 340, MIN_H = 240;
const EDGES = {
  e: "top-3 bottom-3 right-0 w-1.5 cursor-ew-resize",
  w: "top-3 bottom-3 left-0 w-1.5 cursor-ew-resize",
  s: "left-3 right-3 bottom-0 h-1.5 cursor-ns-resize",
  se: "right-0 bottom-0 size-4 cursor-nwse-resize",
  sw: "left-0 bottom-0 size-4 cursor-nesw-resize",
};

export function windowTitle(win, folder) {
  if (win.file) return `${PROJECTS.find((p) => p.id === win.file.project).title} — ${win.file.name}`;
  if (win.app === "projects" && folder) return PROJECTS.find((p) => p.id === folder).title;
  return APPS[win.app].name;
}

export default function Window({ win, focused }) {
  const { device, folder, focus, close, minimize, toggleMax, setRect, back, remove } = useOS();
  const mac = device === "mac";
  const frame = useRef(null); // position & size
  const inner = useRef(null); // GSAP animates this one, so it never fights dragging
  const first = useRef(true);

  useGSAP(() => {
    const el = inner.current;
    const d = reducedMotion() ? 0 : 1;
    const done = { overwrite: true };

    if (first.current) {
      first.current = false;
      const shown = { x: 0, y: 0, scale: 1, autoAlpha: 1, clearProps: "transform", ...done };
      if (mac) gsap.fromTo(el, { scale: 0.9, y: 16, autoAlpha: 0 }, { ...shown, duration: 0.32 * d, ease: "back.out(1.4)" });
      else if (win.file) gsap.fromTo(el, { x: innerWidth * 0.4, autoAlpha: 0 }, { ...shown, duration: 0.3 * d, ease: "power3.out" });
      else {
        const o = win.origin || { x: innerWidth / 2, y: innerHeight / 2 };
        gsap.fromTo(el, { scale: 0.12, autoAlpha: 0, transformOrigin: `${o.x}px ${o.y}px` }, { ...shown, duration: 0.4 * d, ease: "power3.out" });
      }
      return;
    }
    if (win.closing) {
      gsap.to(el, { ...(mac ? { scale: 0.92 } : win.file ? { x: innerWidth * 0.4 } : { scale: 0.6 }), autoAlpha: 0, duration: 0.2 * d, ease: "power2.in", ...done, onComplete: () => remove(win.id) });
    } else if (win.minimized) {
      const icon = document.getElementById(`dock-${win.app}`)?.getBoundingClientRect();
      const box = frame.current.getBoundingClientRect();
      const to = icon ? { x: icon.x + icon.width / 2 - (box.x + box.width / 2), y: icon.y + icon.height / 2 - (box.y + box.height / 2) } : { y: innerHeight };
      gsap.to(el, { ...to, scale: 0.06, autoAlpha: 0, transformOrigin: "50% 50%", duration: 0.45 * d, ease: "power3.in", ...done });
    } else {
      gsap.to(el, { x: 0, y: 0, scale: 1, autoAlpha: 1, clearProps: "transform", duration: 0.38 * d, ease: "power3.out", ...done });
    }
  }, [win.closing, win.minimized]);

  // Move keyboard focus into a new window, and give it back afterwards.
  useEffect(() => {
    const before = document.activeElement;
    if (!frame.current.contains(before)) frame.current.focus({ preventScroll: true });
    return () => before?.isConnected && document.activeElement === document.body && before.focus({ preventScroll: true });
  }, []);

  /* Drag (edge = null) or resize. Writes styles directly while moving, then saves. */
  const track = (e, edge) => {
    if (!mac || e.button !== 0 || e.target.closest("button, a")) return;
    const el = frame.current, target = e.currentTarget;
    const from = el.getBoundingClientRect();
    const start = { x: from.x, y: from.y, w: from.width, h: from.height };
    let rect = null;

    const move = (ev) => {
      const dx = ev.clientX - e.clientX, dy = ev.clientY - e.clientY;
      if (!rect && Math.hypot(dx, dy) < 3) return;
      let { x, y, w, h } = start;
      if (!edge) {
        if (win.maximized) { // shrink back under the pointer
          x = e.clientX - (win.w * (e.clientX - start.x)) / start.w;
          w = win.w; h = win.h;
        }
        x = Math.min(Math.max(x + dx, 100 - w), innerWidth - 100);
        y = Math.min(Math.max(y + dy, 28), innerHeight - 60);
      } else {
        if (edge.includes("e")) w = Math.max(MIN_W, w + dx);
        if (edge.includes("s")) h = Math.max(MIN_H, h + dy);
        if (edge.includes("w")) { w = Math.max(MIN_W, w - dx); x = start.x + start.w - w; }
      }
      rect = { x, y, w, h };
      Object.assign(el.style, { left: `${x}px`, top: `${y}px`, width: `${w}px`, height: `${h}px` });
    };
    const end = () => {
      target.removeEventListener("pointermove", move);
      target.removeEventListener("pointerup", end);
      target.removeEventListener("pointercancel", end);
      if (rect) setRect(win.id, rect);
    };
    target.setPointerCapture(e.pointerId);
    target.addEventListener("pointermove", move);
    target.addEventListener("pointerup", end);
    target.addEventListener("pointercancel", end);
  };

  const View = win.file ? FILE_VIEWS[win.file.kind] : VIEWS[win.app];
  const title = windowTitle(win, folder);
  const dark = win.app === "terminal";
  const backLabel = win.file ? "Back" : win.app === "projects" && folder ? "Projects" : "Home";
  const pos = !mac
    ? { inset: 0 }
    : win.maximized
      ? { left: 8, top: 36, width: "calc(100vw - 16px)", height: "calc(100dvh - 132px)" }
      : { left: win.x, top: win.y, width: win.w, height: win.h };

  return (
    <section
      ref={frame}
      role="dialog"
      aria-label={title}
      tabIndex={-1}
      inert={win.minimized || win.closing}
      onPointerDownCapture={() => focus(win.id)}
      className="pointer-events-auto fixed outline-none inert:pointer-events-none"
      style={{ ...pos, zIndex: win.z }}
    >
      <div
        ref={inner}
        className={`flex size-full flex-col overflow-hidden bg-canvas text-ink mac:rounded-xl mac:text-sm ${focused ? "mac:shadow-win" : "mac:shadow-win-idle"}`}
        style={dark ? { colorScheme: "dark" } : undefined}
      >
        <header
          onPointerDown={(e) => track(e, null)}
          onDoubleClick={(e) => mac && !e.target.closest("button") && toggleMax(win.id)}
          className="relative flex shrink-0 select-none items-center border-b border-sep bg-titlebar mac:h-10 mac:px-3.5 touch:h-[calc(var(--sb)+44px)] touch:px-2 touch:pt-[var(--sb)]"
        >
          {mac ? (
            <div className="group/tl z-1 flex gap-2">
              {[["Close", "#ff5f57", "×", () => close(win.id)], ["Minimize", "#febc2e", "–", () => minimize(win.id)], ["Zoom", "#28c840", "+", () => toggleMax(win.id)]].map(([label, color, sign, act]) => (
                <button key={label} aria-label={`${label} ${title}`} onClick={act} style={{ background: focused ? color : undefined }}
                  className="relative grid size-3 place-items-center rounded-full bg-[light-dark(#c9c9ce,#55555a)] text-[10px] leading-none font-extrabold text-black/60 before:absolute before:-inset-1.5">
                  <span className="opacity-0 group-hover/tl:opacity-100" aria-hidden="true">{sign}</span>
                </button>
              ))}
            </div>
          ) : (
            <button onClick={back} className="z-1 flex h-11 items-center gap-0.5 pr-2 text-[17px] text-accent">
              <Glyph name="back" className="size-6.5" strokeWidth={2.4} />{backLabel}
            </button>
          )}
          <h2 className={`pointer-events-none absolute left-1/2 max-w-[calc(100%-190px)] -translate-x-1/2 truncate font-semibold mac:text-[13px] touch:text-[17px] ${focused ? "" : "mac:text-muted"}`}>{title}</h2>
        </header>
        <div className="min-h-0 flex-1 overflow-auto overscroll-contain"><View win={win} focused={focused} /></div>
      </div>
      {mac && !win.maximized && Object.entries(EDGES).map(([edge, cls]) => (
        <div key={edge} aria-hidden="true" onPointerDown={(e) => track(e, edge)} className={`absolute touch-none ${cls}`} />
      ))}
    </section>
  );
}

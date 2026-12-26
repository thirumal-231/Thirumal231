import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { APPS, LAYOUT } from "../data/apps";
import { reducedMotion, useOS } from "../store";
import { AppIcon } from "./icons";
import { originOf } from "./useClock";

const BASE = 50, GROW = 30, REACH = 85;

export default function Dock() {
  const root = useRef(null);
  const { wins, dockClick } = useOS();
  const running = new Set(Object.values(wins).filter((w) => !w.closing).map((w) => w.app));

  // Icons grow with a smooth falloff around the cursor, like the macOS Dock.
  const { contextSafe } = useGSAP(() => {
    if (reducedMotion()) return;
    const icons = gsap.utils.toArray("[data-icon]", root.current);
    const size = icons.map((el) => gsap.quickTo(el, "width", { duration: 0.18, ease: "power2.out" }));
    const move = (e) => {
      const centers = icons.map((el) => { const r = el.getBoundingClientRect(); return r.x + r.width / 2; });
      centers.forEach((c, i) => size[i](BASE + GROW * Math.exp(-((e.clientX - c) ** 2) / (2 * REACH ** 2 * 0.4))));
    };
    const leave = () => size.forEach((s) => s(BASE));
    const el = root.current;
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); };
  }, { scope: root });

  const click = contextSafe((e, id) => {
    if (!running.has(id) && !reducedMotion()) {
      gsap.fromTo(e.currentTarget.querySelector("[data-icon]"), { y: 0 }, { keyframes: { y: [0, -20, 0, -7, 0] }, duration: 0.7, ease: "power1.inOut", overwrite: "auto" });
    }
    dockClick(id, originOf(e));
  });

  return (
    <nav ref={root} aria-label="Dock" className="fixed bottom-2 left-1/2 z-900 flex h-17 -translate-x-1/2 items-end gap-2 rounded-[20px] border border-glass-edge bg-glass px-2.5 pb-2.5 shadow-lg backdrop-blur-2xl backdrop-saturate-150">
      {LAYOUT.macDock.map((id) =>
        id === "|" ? <span key={id} className="mx-0.5 h-11 w-px bg-white/40" aria-hidden="true" /> : (
          <button key={id} id={`dock-${id}`} aria-label={APPS[id].name} onClick={(e) => click(e, id)} className="group relative rounded-xl">
            <span data-icon className="block" style={{ width: BASE }}><AppIcon id={id} className="w-full" /></span>
            <span aria-hidden="true" className="pointer-events-none absolute bottom-[calc(100%+10px)] left-1/2 hidden -translate-x-1/2 rounded-md bg-menu px-2.5 py-0.5 text-xs whitespace-nowrap shadow-md group-hover:block group-focus-visible:block">{APPS[id].name}</span>
            {running.has(id) && <span aria-hidden="true" className="absolute -bottom-1.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-white shadow" />}
          </button>
        )
      )}
    </nav>
  );
}

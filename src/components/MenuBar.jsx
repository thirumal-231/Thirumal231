import { useEffect, useRef, useState } from "react";
import { APPS } from "../data/apps";
import { SOCIALS } from "../data/content";
import { isDark, toggleTheme, useOS, usePrefs } from "../store";
import { Glyph } from "./icons";
import { fmt, useClock } from "./useClock";

const itemCls = "block w-full rounded-[5px] px-2.5 py-1 text-left text-ink hover:bg-fill hover:text-white focus-visible:bg-fill focus-visible:text-white focus-visible:outline-none";

export default function MenuBar({ front }) {
  const { open, closeAll } = useOS();
  const dark = usePrefs(isDark);
  const now = useClock();
  const [menu, setMenu] = useState(null);
  const bar = useRef(null);

  useEffect(() => {
    if (!menu) return;
    const outside = (e) => !bar.current.contains(e.target) && setMenu(null);
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [menu]);

  const onKeyDown = (e) => {
    if (!menu) return;
    const root = bar.current.querySelector(`[data-menu="${menu}"]`);
    if (e.key === "Escape") {
      e.preventDefault(); // don't also close a window
      e.nativeEvent.stopImmediatePropagation();
      setMenu(null);
      root.querySelector("button").focus();
    }
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const items = [...root.querySelectorAll('[role="menuitem"]')];
      const i = items.indexOf(document.activeElement);
      const step = e.key === "ArrowDown" ? 1 : -1;
      items[i < 0 ? (step > 0 ? 0 : items.length - 1) : (i + step + items.length) % items.length].focus();
    }
  };

  const item = (label, act) => <button key={label} role="menuitem" className={itemCls} onClick={() => { setMenu(null); act(); }}>{label}</button>;
  const rule = <hr className="mx-2 my-1.5 border-sep" />;

  const renderMenu = (id, label, content, ariaLabel) => (
    <div className="relative" data-menu={id} onPointerEnter={() => menu && setMenu(id)}>
      <button aria-haspopup="menu" aria-expanded={menu === id} aria-label={ariaLabel} onClick={() => setMenu(menu === id ? null : id)}
        className="h-5.5 rounded-[5px] px-2.5 hover:bg-chip aria-expanded:bg-chip">{label}</button>
      {menu === id && <div role="menu" className="absolute top-6.5 left-0 min-w-56 rounded-[9px] bg-menu p-1.5 shadow-win backdrop-blur-2xl">{content}</div>}
    </div>
  );

  return (
    <header ref={bar} onKeyDown={onKeyDown} aria-label="Menu bar" className="fixed inset-x-0 top-0 z-1000 flex h-7 select-none items-center justify-between bg-menubar px-2.5 text-[13px] backdrop-blur-2xl backdrop-saturate-150">
      <div className="flex items-center gap-0.5">
        {renderMenu("main", <span className="text-[15px] font-extrabold">T</span>, <>
          {item("About Thirumal", () => open("about"))}
          {item("System Settings…", () => open("settings"))}
          {rule}
          {item("Open Resume", () => open("resume"))}
          {item(dark ? "Use Light Mode" : "Use Dark Mode", toggleTheme)}
          {rule}
          {item("Close All Windows", closeAll)}
        </>, "Main menu")}
        <b className="px-2.5">{front ? APPS[front.app].name : "Thirumal"}</b>
        {renderMenu("go", "Go", Object.keys(APPS).filter((id) => !APPS[id].href).map((id) => item(APPS[id].name, () => open(id))))}
        {renderMenu("connect", "Connect", SOCIALS.map((s) => (
          <a key={s.label} role="menuitem" className={itemCls} href={s.href} target="_blank" rel="noopener" onClick={() => setMenu(null)}>{s.label} ↗</a>
        )))}
      </div>
      <div className="flex items-center gap-0.5">
        <button onClick={toggleTheme} aria-label={dark ? "Use light mode" : "Use dark mode"} className="rounded-[5px] px-2 py-1 hover:bg-chip"><Glyph name={dark ? "sun" : "moon"} className="size-4" /></button>
        <span className="px-2"><Glyph name="wifi" className="size-4" /></span>
        <time className="px-2 tabular-nums">{fmt(now, { weekday: "short", day: "numeric", month: "short" })}&ensp;{fmt(now, { hour: "numeric", minute: "2-digit" })}</time>
      </div>
    </header>
  );
}

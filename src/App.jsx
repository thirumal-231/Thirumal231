import { useEffect, useLayoutEffect } from "react";
import { APPS } from "./data/apps";
import { detectDevice, frontOf, isDark, useOS, usePrefs } from "./store";
import Wallpaper from "./components/Wallpaper";
import MenuBar from "./components/MenuBar";
import Welcome from "./components/Welcome";
import DesktopIcons from "./components/DesktopIcons";
import Dock from "./components/Dock";
import Window from "./components/Window";
import HomeScreen, { HomeIndicator, StatusBar } from "./components/HomeScreen";

export default function App() {
  const { device, wins } = useOS();
  const { theme, wallpaper } = usePrefs();
  const dark = usePrefs(isDark);
  const front = frontOf(wins);
  const mac = device === "mac";

  useLayoutEffect(() => { document.documentElement.dataset.device = device; }, [device]);

  useLayoutEffect(() => {
    if (theme === "auto") delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content = dark ? "#000000" : "#f4f4f8";
  }, [theme, dark]);

  // Links like /#projects open an app, and the address follows the front window.
  useEffect(() => {
    const openHash = () => {
      const id = location.hash.slice(1);
      if (APPS[id] && !APPS[id].href) useOS.getState().open(id);
    };
    openHash();
    addEventListener("hashchange", openHash);
    const stop = useOS.subscribe((s, prev) => {
      if (s.wins === prev.wins) return;
      const app = frontOf(s.wins)?.app;
      const hash = app ? `#${app}` : "";
      if (hash !== location.hash) history.replaceState(null, "", hash || location.pathname + location.search);
    });
    return () => { removeEventListener("hashchange", openHash); stop(); };
  }, []);

  useEffect(() => {
    const onResize = () => {
      const s = useOS.getState();
      const next = detectDevice();
      if (next !== s.device) s.setDevice(next);
      s.fitToScreen();
    };
    const onKey = (e) => {
      if (e.key !== "Escape" || e.defaultPrevented) return;
      const s = useOS.getState();
      const w = frontOf(s.wins);
      if (!w) return;
      s.device === "mac" ? s.close(w.id) : s.back();
    };
    addEventListener("resize", onResize);
    addEventListener("keydown", onKey);
    return () => { removeEventListener("resize", onResize); removeEventListener("keydown", onKey); };
  }, []);

  return (
    <>
      <div className="fixed inset-0" aria-hidden="true">
        <Wallpaper id={wallpaper} />
        <div className="absolute inset-0 bg-[light-dark(transparent,rgba(0,0,0,0.42))]" />
      </div>
      {mac ? (
        <>
          <MenuBar front={front} />
          <main><Welcome /><DesktopIcons /></main>
        </>
      ) : (
        <>
          <StatusBar appOpen={!!front} />
          <HomeScreen hidden={!!front} />
        </>
      )}
      <div className="pointer-events-none fixed inset-0 z-30">
        {Object.values(wins).map((w) => <Window key={w.id} win={w} focused={front?.id === w.id} />)}
      </div>
      {mac ? <Dock /> : front && <HomeIndicator />}
    </>
  );
}

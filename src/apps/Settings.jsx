import { useOS, usePrefs } from "../store";
import Wallpaper, { WALLPAPERS } from "../components/Wallpaper";
import { Group, Page, Row, SectionTitle } from "./ui";

const DEVICE_LABEL = { mac: "macOS-style (laptop)", ipad: "iPadOS-style (tablet)", ios: "iOS-style (phone)" };

export default function Settings() {
  const { device } = useOS();
  const { theme, setTheme, wallpaper, setWallpaper } = usePrefs();
  return (
    <Page>
      <Group>
        <div className="flex items-center gap-4 px-4 py-3">
          <img src="/images/avatar.jpg" alt="" className="size-14 rounded-full object-cover" />
          <span><b className="block">Thirumala Reddy</b><small className="text-[13px] text-muted">Portfolio settings</small></span>
        </div>
      </Group>
      <SectionTitle>Appearance</SectionTitle>
      <fieldset className="grid grid-cols-3 rounded-[9px] bg-chip p-0.5">
        <legend className="sr-only">Appearance</legend>
        {["light", "dark", "auto"].map((m) => (
          <label key={m} className="cursor-pointer rounded-[7px] py-1.5 text-center font-medium capitalize has-checked:bg-card has-checked:shadow has-focus-visible:outline-2 has-focus-visible:outline-accent">
            <input type="radio" name="theme" className="sr-only" checked={theme === m} onChange={() => setTheme(m)} />{m}
          </label>
        ))}
      </fieldset>
      <SectionTitle>Wallpaper</SectionTitle>
      <fieldset className="grid grid-cols-3 gap-3">
        <legend className="sr-only">Wallpaper</legend>
        {Object.entries(WALLPAPERS).map(([id, w]) => (
          <label key={id} className="group cursor-pointer text-center text-[13px]">
            <input type="radio" name="wallpaper" className="sr-only" checked={wallpaper === id} onChange={() => setWallpaper(id)} />
            <span className="mb-1.5 block aspect-4/3 overflow-hidden rounded-[10px] ring-1 ring-sep group-has-checked:outline-3 group-has-checked:outline-offset-2 group-has-checked:outline-accent"><Wallpaper id={id} /></span>{w.name}
          </label>
        ))}
      </fieldset>
      <SectionTitle>About this portfolio</SectionTitle>
      <Group>
        <Row label="Layout">{DEVICE_LABEL[device]}</Row>
        <Row label="Built with">React, Tailwind CSS, GSAP &amp; Zustand</Row>
        <Row label="Source code"><a href="https://github.com/thirumal-231/Thirumal231" target="_blank" rel="noopener" className="text-accent">GitHub ↗</a></Row>
      </Group>
      <p className="mx-1 mt-4 text-[13px] text-muted">Tip: resize your browser window to see the laptop, tablet and phone versions.</p>
    </Page>
  );
}

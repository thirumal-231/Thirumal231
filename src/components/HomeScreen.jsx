import { APPS, LAYOUT } from "../data/apps";
import { useOS } from "../store";
import { AppIcon, Glyph } from "./icons";
import { fmt, originOf, useClock } from "./useClock";

const glass = "border border-glass-edge bg-glass backdrop-blur-2xl backdrop-saturate-150";

export function StatusBar({ appOpen }) {
  const now = useClock();
  const { device } = useOS();
  return (
    <div aria-hidden="true" className={`pointer-events-none fixed inset-x-0 top-0 z-1000 flex h-[var(--sb)] items-center gap-2 px-6.5 pt-[env(safe-area-inset-top)] font-semibold transition-colors duration-300 ipad:text-[13px] ${appOpen ? "text-ink" : "text-white"}`}>
      <span>{fmt(now, { hour: "numeric", minute: "2-digit" }).replace(/\s?[AP]M$/i, "")}</span>
      {device === "ipad" && <span>{fmt(now, { weekday: "short", day: "numeric", month: "short" })}</span>}
      <span className="ml-auto flex items-center gap-1.5">
        <Glyph name="signal" className="size-4.5" /><Glyph name="wifi" className="size-4.5" strokeWidth={2.4} />
        <span className="flex h-3 w-6 rounded-[4px] border-[1.5px] border-current p-[1.5px]"><span className="w-3/4 rounded-[1.5px] bg-current" /></span>
      </span>
    </div>
  );
}

export function HomeIndicator() {
  const { closeAll } = useOS();
  return (
    <button onClick={closeAll} aria-label="Go to home screen" className="fixed bottom-0 left-1/2 z-1000 flex h-[calc(22px+env(safe-area-inset-bottom))] w-42 -translate-x-1/2 justify-center pt-3">
      <span className="h-[5px] w-33 rounded-full bg-ink opacity-85" />
    </button>
  );
}

export default function HomeScreen({ hidden }) {
  const { open } = useOS();
  const now = useClock();
  const icon = "ios:size-15 ipad:size-18";

  return (
    <div inert={hidden} className={`transition-[scale,opacity,filter] duration-350 ${hidden ? "scale-92 opacity-0 blur-xs" : ""}`}>
      <main aria-label="Home screen" className="fixed inset-0 overflow-y-auto px-5.5 pt-[calc(var(--sb)+12px)] pb-[calc(130px+env(safe-area-inset-bottom))] text-white *:mx-auto *:max-w-[780px]">
        <h1 className="mb-5 font-display text-[34px] leading-none font-semibold tracking-tight ipad:mt-6 ipad:mb-8 ipad:text-6xl">
          <span className="mb-1.5 block text-lg font-normal tracking-normal ipad:text-2xl">Hey, I'm Thirumal! Welcome to my</span>{" "}portfolio
        </h1>
        <section className="mb-6.5 grid grid-cols-[minmax(0,1fr)_132px] gap-4 ipad:mb-9 ipad:grid-cols-[minmax(0,1fr)_170px]">
          <button onClick={(e) => open("about", originOf(e))} className={`flex rounded-[22px] p-4 text-left ios:flex-col ios:justify-between ios:gap-2 ipad:items-center ipad:gap-4.5 ${glass}`}>
            <img src="/images/avatar.jpg" alt="" className="size-12 rounded-full border-2 border-white/70 object-cover ipad:size-21" />
            <span>
              <b className="block text-[17px] leading-tight ipad:text-[22px]">Thirumala Reddy</b>
              <span className="block text-[13px]">Full Stack Developer</span>
              <span className="mt-1.5 inline-block rounded-full bg-white/95 px-2.5 py-0.5 text-xs font-semibold text-[#157a35]">Open to work</span>
            </span>
          </button>
          <div className={`flex aspect-square flex-col rounded-[22px] p-4 ${glass}`}>
            <span className="text-[13px] font-bold">{fmt(now, { weekday: "long" })}</span>
            <span className="text-[46px] leading-[1.05] font-light">{now.getDate()}</span>
            <span className="mt-auto text-xs">Chennai, TN</span>
          </div>
        </section>
        <section aria-label="Apps" className="grid grid-cols-4 gap-x-3 gap-y-5.5 ipad:grid-cols-6 ipad:gap-x-4 ipad:gap-y-8.5">
          {LAYOUT.touchGrid.map((id) => (
            <button key={id} onClick={(e) => open(id, originOf(e))} className="flex flex-col items-center gap-1.5 active:brightness-75">
              <AppIcon id={id} className={icon} />
              <span className="text-[11.5px] whitespace-nowrap ipad:text-[13px] [text-shadow:0_1px_3px_rgba(0,0,0,0.6)]">{APPS[id].name}</span>
            </button>
          ))}
        </section>
      </main>
      <nav aria-label="Dock" className={`fixed bottom-[calc(12px+env(safe-area-inset-bottom))] left-1/2 flex w-[calc(100%-20px)] max-w-95 -translate-x-1/2 justify-around rounded-[32px] px-3 py-3.5 ipad:w-auto ipad:max-w-none ipad:gap-5.5 ipad:px-5 ${glass}`}>
        {LAYOUT.touchDock.map((id) => (
          <button key={id} aria-label={APPS[id].name} onClick={(e) => open(id, originOf(e))} className="active:brightness-75"><AppIcon id={id} className={icon} /></button>
        ))}
      </nav>
    </div>
  );
}

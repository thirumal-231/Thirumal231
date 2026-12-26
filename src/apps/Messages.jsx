import { useEffect, useRef, useState } from "react";
import { EMAIL, SOCIALS } from "../data/content";
import { Glyph } from "../components/icons";

const bubble = "max-w-[78%] rounded-[19px] px-3.5 py-2 text-[15px] leading-snug wrap-anywhere animate-[pop_.25s_ease]";
const Bubble = ({ mine, children }) => <div className={`${bubble} ${mine ? "self-end rounded-br-md bg-fill text-white" : "self-start rounded-bl-md bg-bubble"}`}>{children}</div>;

/* A chat-style contact page. Sending opens the visitor's email app with the message filled in. */
export default function Messages() {
  const [sent, setSent] = useState([]);
  const log = useRef(null);
  const timer = useRef(0);

  useEffect(() => { if (sent.length) log.current.scrollTop = log.current.scrollHeight; }, [sent]);
  useEffect(() => () => clearTimeout(timer.current), []);

  const send = (e) => {
    e.preventDefault();
    const text = e.target.msg.value.trim();
    if (!text) return;
    e.target.reset();
    setSent((m) => [...m, { mine: true, text }]);
    timer.current = setTimeout(() => {
      setSent((m) => [...m, { text: "Opening your email app so this reaches me 📬" }]);
      location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Hello from your portfolio")}&body=${encodeURIComponent(text)}`;
    }, 600);
  };

  return (
    <div className="flex h-full flex-col bg-card">
      <div className="flex shrink-0 flex-col items-center gap-0.5 border-b border-sep p-3">
        <img src="/images/avatar.jpg" alt="" className="size-13 rounded-full object-cover" />
        <b>Thirumal</b>
        <small className="text-xs text-muted">Usually replies within a day</small>
      </div>
      <div ref={log} aria-live="polite" className="flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto px-3.5 pt-3 pb-4">
        <p className="mb-1.5 self-center text-xs text-muted">Today</p>
        <Bubble>Hey! 👋 Thanks for stopping by.</Bubble>
        <Bubble>I'm open to backend &amp; full stack roles — 📍 Chennai, happy to work remote.</Bubble>
        <Bubble>Pick wherever you like to chat, or just type below and it'll land in my inbox 📬</Bubble>
        <div className="my-2.5 grid grid-cols-[repeat(auto-fill,minmax(170px,1fr))] gap-2">
          {SOCIALS.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener" className="flex min-w-0 items-center gap-3 rounded-[14px] bg-canvas px-3 py-2.5 hover:bg-chip">
              <Glyph name={s.glyph} className="size-5.5 text-accent" />
              <span className="min-w-0"><b className="block text-sm">{s.label}</b><small className="block truncate text-xs text-muted">{s.value}</small></span>
            </a>
          ))}
        </div>
        {sent.map((m, i) => <Bubble key={i} mine={m.mine}>{m.text}</Bubble>)}
      </div>
      <form onSubmit={send} className="flex shrink-0 gap-2 border-t border-sep px-3 py-2 touch:pb-[calc(26px+env(safe-area-inset-bottom))]">
        <input name="msg" placeholder="Message" aria-label="Write a message" autoComplete="off" className="min-w-0 flex-1 rounded-full border border-sep bg-canvas px-3.5 py-2 text-base outline-none placeholder:text-muted focus:border-accent mac:text-sm" />
        <button aria-label="Send" className="grid size-9 shrink-0 place-items-center self-center rounded-full bg-fill text-white"><Glyph name="send" className="size-4.5" strokeWidth={2.6} /></button>
      </form>
    </div>
  );
}

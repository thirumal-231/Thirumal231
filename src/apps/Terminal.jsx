import { useEffect, useRef, useState } from "react";
import { APPS } from "../data/apps";
import { EXPERIENCE, PROJECTS, SKILLS, SOCIALS } from "../data/content";
import { isDark, useOS, usePrefs } from "../store";

const Prompt = () => <span className="whitespace-nowrap text-[#4be37a]">thirumal@portfolio ~ %</span>;
const Muted = ({ children }) => <span className="text-[#a1a1a8]">{children}</span>;
const Blue = ({ children }) => <span className="text-[#64d2ff]">{children}</span>;
const names = Object.keys(APPS).join(", ");

const SkillsTable = () => (
  <div className="my-1">
    <table className="w-full border-collapse text-left align-top [&_td]:py-1 [&_td]:align-top [&_th]:pb-1.5">
      <thead><tr className="border-b border-dashed border-white/25"><th className="w-[36%] pr-3">Category</th><th>Technologies</th></tr></thead>
      <tbody>{SKILLS.map((s) => <tr key={s.group}><th scope="row" className="pt-1 pr-3 align-top font-semibold text-[#4be37a]">{s.group}</th><td>{s.items.join(", ")}</td></tr>)}</tbody>
    </table>
    <p className="mt-1.5 border-t border-dashed border-white/25 pt-1.5"><Muted>{SKILLS.length} categories, {SKILLS.flatMap((s) => s.items).length} skills loaded</Muted></p>
  </div>
);

const HELP = [
  ["whoami", "who is Thirumal?"], ["ls", "list projects"], ["skills", "tech stack"], ["experience", "work history"], ["contact", "ways to reach me"],
  ["resume", "open my resume"], ["open <name>", `open a project or app (${names})`], ["theme [light|dark|auto]", "change the theme"], ["date, echo, clear, exit", ""],
];

/* Each command returns something to print, or null. */
const COMMANDS = {
  help: () => <>Available commands:{HELP.map(([c, d]) => <div key={c} className="pl-4"><b>{c}</b>{d && <Muted>{"  "}{d}</Muted>}</div>)}</>,
  whoami: () => "Thirumala Reddy — backend-focused full stack developer from Chennai.\nNode.js · Express · React · PostgreSQL · WebSockets · AWS",
  ls: () => PROJECTS.map((p) => <div key={p.id}><Blue>{p.id}/</Blue>{"  "}{p.subtitle}</div>),
  projects: () => COMMANDS.ls(),
  skills: () => <SkillsTable />,
  experience: () => EXPERIENCE.map((x) => `${x.role} @ ${x.company}  (${x.dates})`).join("\n"),
  contact: () => SOCIALS.map((s) => <div key={s.label}>{s.label.padEnd(12)} <a href={s.href} target="_blank" rel="noopener" className="text-[#64d2ff] hover:underline">{s.value}</a></div>),
  resume: () => { setTimeout(() => useOS.getState().open("resume"), 150); return "Opening resume…"; },
  open: (arg = "") => {
    const os = useOS.getState();
    const project = PROJECTS.find((p) => p.id === arg.replace(/\/$/, ""));
    if (!project && !Object.hasOwn(APPS, arg)) return `open: can't find "${arg}". Try: ${names}`;
    setTimeout(() => (project ? os.openFolder(project.id) : os.open(arg)), 150);
    return `Opening ${project ? project.title : APPS[arg].name}…`;
  },
  theme: (arg) => {
    const prefs = usePrefs.getState();
    const mode = ["light", "dark", "auto"].includes(arg) ? arg : isDark(prefs) ? "light" : "dark";
    prefs.setTheme(mode);
    return `Theme set to ${mode}.`;
  },
  date: () => new Date().toString(),
  echo: (...args) => args.join(" ") || " ",
  sudo: (...args) => {
    if (args.join(" ") !== "hire-me") return "Nice try 😄 — try: sudo hire-me";
    setTimeout(() => useOS.getState().open("messages"), 400);
    return "🎉 Permission granted. Opening Messages…";
  },
  exit: () => { setTimeout(() => useOS.getState().close("terminal"), 200); return "Bye 👋"; },
};

export default function Terminal({ win }) {
  const [lines, setLines] = useState(() => [
    { out: <Muted>Last login: {new Date().toDateString()} on ttys001. Type <b className="text-white">help</b> to see what I can do.</Muted> },
    { cmd: "skills", out: <SkillsTable /> },
  ]);
  const past = useRef([]);
  const at = useRef(0);
  const input = useRef(null);
  const end = useRef(null);
  const lastRun = useRef(win.run?.n);
  const mounted = useRef(false);

  const run = (raw) => {
    const text = raw.trim();
    if (text) at.current = past.current.push(text);
    const [cmd, ...args] = text.split(/\s+/);
    const name = cmd.toLowerCase();
    if (name === "clear") return setLines([]);
    const out = !text ? null : Object.hasOwn(COMMANDS, name) ? COMMANDS[name](...args) : `zsh: command not found: ${cmd}. Type help for a list.`;
    setLines((l) => [...l, { cmd: text, out }]);
  };

  // "Skills" icon tapped while the terminal is already open
  useEffect(() => {
    if (!win.run || win.run.n === lastRun.current) return;
    lastRun.current = win.run.n;
    run(win.run.cmd);
  }, [win.run]);

  useEffect(() => {
    if (mounted.current) end.current.scrollIntoView({ block: "end" });
    mounted.current = true;
  }, [lines]);

  // Phones would pop up the keyboard, so only focus on a laptop.
  useEffect(() => {
    if (useOS.getState().device !== "mac") return;
    const t = setTimeout(() => input.current?.focus({ preventScroll: true }), 60);
    return () => clearTimeout(t);
  }, []);

  // ↑ / ↓ step through earlier commands, like a real shell.
  const onKeyDown = (e) => {
    const step = { ArrowUp: -1, ArrowDown: 1 }[e.key];
    if (!step) return;
    e.preventDefault();
    at.current = Math.max(0, Math.min(at.current + step, past.current.length));
    e.target.value = past.current[at.current] ?? "";
  };

  return (
    <div onClick={() => getSelection().isCollapsed && input.current.focus()} className="min-h-full cursor-text bg-[#17181d] px-3.5 pt-3 pb-6 font-mono text-[13px] leading-relaxed text-[#e8e8ec] ios:text-xs touch:pb-12">
      <div role="log" aria-live="polite">
        {lines.map((l, i) => (
          <div key={i} className="whitespace-pre-wrap wrap-anywhere">
            {l.cmd !== undefined && <div><Prompt /> {l.cmd}</div>}
            {l.out}
          </div>
        ))}
      </div>
      <form className="flex items-center gap-2" onSubmit={(e) => { e.preventDefault(); const v = input.current.value; input.current.value = ""; run(v); }}>
        <label htmlFor="termInput"><Prompt /></label>
        {/* 16px on phones stops iOS zooming in on focus */}
        <input ref={input} id="termInput" onKeyDown={onKeyDown} autoComplete="off" autoCapitalize="off" spellCheck="false" enterKeyHint="go" className="min-w-0 flex-1 bg-transparent outline-none ios:text-base" />
      </form>
      <div ref={end} />
    </div>
  );
}

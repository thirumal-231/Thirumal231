import { useId } from "react";

/* ---------- Line glyphs ---------- */
const GLYPHS = {
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
  whatsapp: <><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z" /><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-1.8-1.8l.8-1-1-2z" /></>,
  linkedin: <><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" /></>,
  github: <path d="M9 19c-4 1.5-4-2-6-2.5m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.6 11.6 0 0 0-6 0C6.8 2.3 5.8 2.6 5.8 2.6a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4.4 9c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />,
  x: <path d="M4 4l16 16M20 4 4 20" />,
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5v.01" /></>,
  youtube: <><rect x="2" y="5" width="20" height="14" rx="4" /><path d="m10 9 5 3-5 3z" /></>,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></>,
  back: <path d="m15 5-7 7 7 7" />,
  send: <path d="M12 19V5M5 12l7-7 7 7" />,
  moon: <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>,
  wifi: <><path d="M2 9a15 15 0 0 1 20 0M5.5 12.5a10 10 0 0 1 13 0M9 16a5 5 0 0 1 6 0" /><circle cx="12" cy="19.5" r="1" fill="currentColor" /></>,
  signal: <g fill="currentColor" stroke="none"><rect x="2" y="15" width="3" height="5" rx="1" /><rect x="7" y="11" width="3" height="9" rx="1" /><rect x="12" y="7" width="3" height="13" rx="1" /><rect x="17" y="3" width="3" height="17" rx="1" /></g>,
  play: <path d="M8 5v14l11-7z" fill="currentColor" stroke="none" />,
  folder: <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />,
  person: <><circle cx="12" cy="8.5" r="3.5" /><path d="M5 20a7 7 0 0 1 14 0" /></>,
  doc: <><path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z" /><path d="M14 3v5h5M9 13h6M9 17h6" /></>,
  medal: <><circle cx="12" cy="9" r="5" /><path d="m9 13.5-1.5 7L12 18l4.5 2.5-1.5-7" /></>,
};

export function Glyph({ name, className = "size-5", strokeWidth = 2 }) {
  return (
    <svg viewBox="0 0 24 24" className={`shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {GLYPHS[name]}
    </svg>
  );
}

/* ---------- App icons (original artwork on a 100×100 tile) ---------- */
const soft = { filter: "drop-shadow(0 2px 2px rgba(0,0,0,.28))" };
const line = { fill: "none", stroke: "#fff", strokeLinecap: "round", strokeLinejoin: "round" };

const ART = {
  projects: [["#7fd0ff", "#1668e8"], <g style={soft}>
    <path d="M18 34a6 6 0 0 1 6-6h17l8 8h27a6 6 0 0 1 6 6v6H18z" fill="#0f4fb8" />
    <rect x="25" y="35" width="50" height="26" rx="3" fill="#fff" />
    <path d="M31 42h26M31 48h36" stroke="#a9c6ee" strokeWidth="3" strokeLinecap="round" />
    <path d="M15 51a5 5 0 0 1 5-5h60a5 5 0 0 1 5 5l-4 21a6 6 0 0 1-6 5H25a6 6 0 0 1-6-5z" fill="#d6efff" />
  </g>],
  about: [["#ffc38a", "#ef5350"], <g style={soft}>
    <rect x="20" y="24" width="60" height="52" rx="8" fill="#fff" />
    <rect x="20" y="24" width="60" height="11" rx="5" fill="#ffd9cc" />
    <circle cx="38" cy="49" r="7" fill="#ef5350" />
    <path d="M27 68a11 11 0 0 1 22 0z" fill="#ef5350" />
    <path d="M56 47h16M56 55h16M56 63h10" stroke="#d9a79f" strokeWidth="3.4" strokeLinecap="round" />
  </g>],
  experience: [["#b9a7ff", "#5443d6"], <g style={soft}>
    <path d="M39 34v-5a5 5 0 0 1 5-5h12a5 5 0 0 1 5 5v5" fill="none" stroke="#e9e3ff" strokeWidth="5" />
    <rect x="17" y="33" width="66" height="44" rx="8" fill="#fff" />
    <path d="M17 41a8 8 0 0 1 8-8h50a8 8 0 0 1 8 8v8c-20 9-46 9-66 0z" fill="#d8ceff" />
    <rect x="44" y="50" width="12" height="10" rx="3" fill="#5443d6" />
  </g>],
  skills: [["#6fe7dc", "#0b7f9e"], <g style={soft} {...line} strokeWidth="7">
    <path d="M35 34 19 50l16 16M65 34l16 16-16 16M56 27 44 73" />
  </g>],
  certs: [["#ffe27a", "#f08a12"], <g style={soft}>
    <path d="M37 54 29 82l12-5 8 8 5-24zM63 54l8 28-12-5-8 8-5-24z" fill="#d8453a" />
    <circle cx="50" cy="42" r="24" fill="#fff" />
    <circle cx="50" cy="42" r="18" fill="#ffd34d" />
    <path d="m50 30 3.7 7.6 8.3 1.2-6 5.9 1.4 8.3-7.4-4-7.4 4 1.4-8.3-6-5.9 8.3-1.2z" fill="#fff" />
  </g>],
  resume: [["#ff9a8c", "#c9273f"], <g style={soft}>
    <path d="M28 18h31l15 15v45a5 5 0 0 1-5 5H28a5 5 0 0 1-5-5V23a5 5 0 0 1 5-5z" fill="#fff" />
    <path d="M59 18v11a4 4 0 0 0 4 4h11z" fill="#f6c4c4" />
    <circle cx="37" cy="37" r="6" fill="#c9273f" />
    <path d="M33 54h32M33 62h32M33 70h20" stroke="#e2a6ad" strokeWidth="4" strokeLinecap="round" />
  </g>],
  messages: [["#84f59b", "#12a540"], <g style={soft}>
    <path d="M50 22c19 0 33 11.500 33 26S69 74 50 74c-4 0-8-.5-11.500-1.500L23 79l5-13c-7-5-11-11-11-18 0-14.500 14-26 33-26z" fill="#fff" />
    <circle cx="36" cy="48" r="4" fill="#12a540" /><circle cx="50" cy="48" r="4" fill="#12a540" /><circle cx="64" cy="48" r="4" fill="#12a540" />
  </g>],
  terminal: [["#5b5f6b", "#15161b"], <g>
    <rect x="12" y="14" width="76" height="72" rx="12" fill="#0c0d11" stroke="#7a7f8d" strokeWidth="2" />
    <path d="m25 34 13 11-13 11" fill="none" stroke="#4be37a" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M45 58h20" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
  </g>],
  settings: [["#e3e6ee", "#7d8496"], <g style={soft}>
    {[...Array(10)].map((_, i) => <rect key={i} x="45.500" y="16" width="9" height="16" rx="3" fill="#3d4352" transform={`rotate(${i * 36} 50 50)`} />)}
    <circle cx="50" cy="50" r="25" fill="#3d4352" /><circle cx="50" cy="50" r="17" fill="#cfd4e0" /><circle cx="50" cy="50" r="7" fill="#3d4352" />
  </g>],
  github: [["#565c68", "#14161b"], <g transform="translate(20 20) scale(2.5)" {...line} strokeWidth="1.900">{GLYPHS.github}</g>],
  linkedin: [["#5ab2ff", "#0a5cb8"], <g style={soft} {...line} strokeWidth="8"><path d="M31 44v26M31 29v.1M49 70V44M49 57a10 10 0 0 1 20 0v13" /></g>],
};

export function AppIcon({ id, className = "size-15" }) {
  const gid = useId();
  const [[from, to], art] = ART[id];
  return (
    <svg viewBox="0 0 100 100" className={`block shrink-0 drop-shadow-md ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0.300" y2="1"><stop stopColor={from} /><stop offset="1" stopColor={to} /></linearGradient>
      </defs>
      <rect x="1" y="1" width="98" height="98" rx="23" fill={`url(#${gid})`} />
      {art}
      <rect x="1.500" y="1.500" width="97" height="97" rx="22.500" fill="none" stroke="#fff" strokeOpacity="0.350" />
    </svg>
  );
}

/* ---------- Finder icons ---------- */
export function FolderIcon({ className = "w-16" }) {
  const gid = useId();
  return (
    <svg viewBox="0 0 100 80" className={`block shrink-0 drop-shadow-md ${className}`} aria-hidden="true">
      <defs><linearGradient id={gid} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#8edbff" /><stop offset="1" stopColor="#3b9fe8" /></linearGradient></defs>
      <path d="M4 12a7 7 0 0 1 7-7h25a7 7 0 0 1 5 2l7 7h41a7 7 0 0 1 7 7v20H4z" fill="#2c84cf" />
      <rect x="3" y="21" width="94" height="55" rx="7" fill={`url(#${gid})`} />
      <path d="M10 22h80" stroke="#fff" strokeOpacity="0.600" strokeWidth="1.500" strokeLinecap="round" />
    </svg>
  );
}

const FILE_ART = { text: ["#5b6575", "doc"], media: ["#7a4ee0", "play"], link: ["#0a6fe0", "globe"] };
export function FileIcon({ kind, glyph, className = "h-16" }) {
  const [color, icon] = FILE_ART[kind];
  return (
    <span className={`relative block aspect-[4/5] shrink-0 ${className}`} style={{ color }}>
      <svg viewBox="0 0 80 100" className="absolute inset-0 size-full drop-shadow" aria-hidden="true">
        <path d="M10 2h42l26 26v64a6 6 0 0 1-6 6H10a6 6 0 0 1-6-6V8a6 6 0 0 1 6-6z" fill="#fff" stroke="#c5cad4" strokeWidth="1.500" />
        <path d="M52 2v20a6 6 0 0 0 6 6h20z" fill="#dfe3ea" />
      </svg>
      <Glyph name={glyph || icon} className="absolute inset-x-0 bottom-[16%] mx-auto size-[45%]" />
    </span>
  );
}

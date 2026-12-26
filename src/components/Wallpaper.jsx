import { useId } from "react";

/* Original wave artwork, recoloured for each wallpaper. */
export const WALLPAPERS = {
  sonoma: { name: "Sunrise", sky: ["#3a1d6e", "#b23a78", "#f08a5a"], waves: [["#d14a7c", "#5b2a9d"], ["#8b34a8", "#2c1f7a"], ["#3f2a9c", "#120f42"]], top: ["#f3a15f", "#a93484"] },
  ocean: { name: "Ocean", sky: ["#052a4f", "#0b5c8e", "#39a6b4"], waves: [["#1c93b0", "#0a4a8a"], ["#1268ab", "#08275e"], ["#0b4585", "#03122f"]], top: ["#4fc4c0", "#0d5f9c"] },
  dusk: { name: "Dusk", sky: ["#14122e", "#3b2a63", "#8c5a86"], waves: [["#6d4a94", "#2d2560"], ["#46377f", "#18173f"], ["#292554", "#090915"]], top: ["#a56b8d", "#3a2c69"] },
};

const WAVES = [
  "C260 430 560 800 940 520 S1400 150 1600 230",
  "C340 570 640 900 1040 660 S1460 410 1600 470",
  "C400 730 760 1010 1120 830 S1480 670 1600 700",
];
const START = ["M0 640", "M0 780", "M0 910"];

export default function Wallpaper({ id, className = "" }) {
  const uid = useId();
  const w = WALLPAPERS[id];
  const Grad = ({ name, stops, ...rest }) => (
    <linearGradient id={`${uid}${name}`} {...rest}>{stops.map((c, i) => <stop key={i} offset={i / (stops.length - 1)} stopColor={c} />)}</linearGradient>
  );
  return (
    <svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" className={`block size-full ${className}`} aria-hidden="true">
      <defs>
        <Grad name="sky" stops={w.sky} x1="0" y1="0" x2="0.300" y2="1" />
        <Grad name="top" stops={w.top} x1="1" y1="0" x2="0" y2="1" />
        {w.waves.map((s, i) => <Grad key={i} name={`w${i}`} stops={s} x1="1" y1="0" x2="0.200" y2="1" />)}
        <Grad name="edge" stops={["#ffffff00", "#ffffffb0", "#ffffff10"]} />
      </defs>
      <rect width="1600" height="1000" fill={`url(#${uid}sky)`} />
      <path d="M700 0C880 210 1220 90 1600 350V0Z" fill={`url(#${uid}top)`} opacity="0.550" />
      <path d="M700 0C880 210 1220 90 1600 350" fill="none" stroke={`url(#${uid}edge)`} strokeWidth="2" />
      {WAVES.map((c, i) => (
        <g key={i}>
          <path d={`${START[i]} ${c} V1000 H0Z`} fill={`url(#${uid}w${i})`} opacity="0.930" />
          <path d={`${START[i]} ${c}`} fill="none" stroke={`url(#${uid}edge)`} strokeWidth="2.500" />
        </g>
      ))}
    </svg>
  );
}

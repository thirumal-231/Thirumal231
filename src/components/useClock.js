import { useEffect, useState } from "react";

export function useClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 5000);
    return () => clearInterval(t);
  }, []);
  return now;
}
export const fmt = (d, options) => d.toLocaleString([], options);

// Centre of the icon that was clicked, so apps can grow out of it.
export const originOf = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
};

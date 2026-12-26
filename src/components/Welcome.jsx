import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { reducedMotion } from "../store";

/* Letters get heavier as the cursor comes near (variable font weight). */
function Letters({ text, base }) {
  return (
    <span aria-hidden="true">
      {[...text].map((ch, i) => <span key={i} data-letter data-base={base} style={{ fontVariationSettings: `"wght" ${base}` }}>{ch === " " ? "\u00a0" : ch}</span>)}
    </span>
  );
}

export default function Welcome() {
  const root = useRef(null);

  useGSAP((_, contextSafe) => {
    if (reducedMotion()) return;
    gsap.from("[data-line]", { y: 24, autoAlpha: 0, duration: 0.8, stagger: 0.12, ease: "power3.out" });

    const letters = gsap.utils.toArray("[data-letter]", root.current);
    const setWeight = (el, weight, duration) => gsap.to(el, { fontVariationSettings: `"wght" ${Math.round(weight)}`, duration, ease: "power2.out", overwrite: "auto" });
    const reset = contextSafe(() => letters.forEach((el) => setWeight(el, +el.dataset.base, 0.5)));
    const move = contextSafe((e) => {
      const boxes = letters.map((el) => el.getBoundingClientRect()); // read first, then write
      letters.forEach((el, i) => {
        const b = boxes[i];
        const d = Math.hypot(e.clientX - (b.x + b.width / 2), e.clientY - (b.y + b.height / 2));
        const base = +el.dataset.base;
        setWeight(el, base + (800 - base) * Math.exp(-(d * d) / 14000), 0.25);
      });
    });
    const el = root.current;
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", reset);
    return () => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", reset); };
  }, { scope: root });

  return (
    <section className="pointer-events-none fixed inset-0 grid select-none place-items-center pb-16 text-center text-white">
      <div ref={root} className="pointer-events-auto px-16 py-10 font-display">
        <p data-line className="text-[clamp(24px,2.4vw,38px)] leading-tight"><span className="sr-only">Hey, I'm Thirumal! Welcome to my</span><Letters text="Hey, I'm Thirumal! Welcome to my" base={300} /></p>
        <h1 data-line className="text-[clamp(88px,11.500vw,184px)] leading-[0.95] tracking-tight"><span className="sr-only">Portfolio of Thirumala Reddy</span><Letters text="portfolio" base={500} /></h1>
        <p data-line className="mt-6 font-sans text-[17px] font-medium">Backend-focused full stack developer, open to new roles</p>
      </div>
    </section>
  );
}

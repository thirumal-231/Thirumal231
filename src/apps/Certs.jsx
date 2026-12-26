import { CERTS } from "../data/content";
import { Page } from "./ui";

export default function Certs() {
  return (
    <Page>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(190px,1fr))] gap-3.5">
        {CERTS.map((c) => (
          <a key={c.title} href={c.href} target="_blank" rel="noopener" className="flex flex-col gap-1 rounded-xl bg-card p-4 transition-transform hover:-translate-y-0.5 mac:ring-1 mac:ring-sep">
            <img src={c.logo} alt="" className="mb-2 size-13 rounded-xl bg-white object-contain ring-1 ring-sep" />
            <b>{c.title}</b>
            <span className="text-[13px] text-muted">{c.by} · {c.year}</span>
            <span className="mt-auto pt-2 font-semibold text-accent">Verify ↗</span>
          </a>
        ))}
      </div>
    </Page>
  );
}

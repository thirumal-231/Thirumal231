import { PROJECTS } from "../data/content";

const find = (win) => PROJECTS.find((p) => p.id === win.file.project);

export function TextFile({ win }) {
  const p = find(win);
  return (
    <article className="min-h-full bg-card px-7 py-6 leading-relaxed touch:pb-12">
      <h2 className="text-2xl font-bold tracking-tight">{p.title}</h2>
      <p className="mb-4 text-muted">{p.subtitle} · {p.dates}</p>
      <div className="space-y-3">{p.caption.map((c) => <p key={c}>{c}</p>)}</div>
      <h3 className="mt-5 mb-1 font-semibold">Built with</h3>
      <p>{p.tags.join(", ")}</p>
      <h3 className="mt-5 mb-1 font-semibold">Links</h3>
      <ul>{p.links.map((l) => <li key={l.href}><a href={l.href} target="_blank" rel="noopener" className="text-accent hover:underline">{l.label} ↗</a></li>)}</ul>
    </article>
  );
}

export function MediaFile({ win, focused }) {
  const p = find(win);
  return (
    <div className="grid h-full place-items-center bg-black">
      {p.media.type === "youtube" ? (
        <iframe title={`${p.title} demo`} src={`https://www.youtube-nocookie.com/embed/${p.media.id}?autoplay=1&rel=0`} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen
          className={`size-full touch:aspect-video touch:h-auto ${focused ? "" : "pointer-events-none"}`} />
      ) : (
        <img src={p.media.src} alt={p.media.alt || `${p.title} demo`} className="size-full min-h-0 object-contain" />
      )}
    </div>
  );
}

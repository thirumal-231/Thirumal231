import { projectFiles } from "../data/apps";
import { PROJECTS } from "../data/content";
import { useOS } from "../store";
import { FileIcon, FolderIcon, Glyph } from "../components/icons";
import { originOf } from "../components/useClock";
import { Chips } from "./ui";

export const thumbOf = (p) => p.media.thumb || p.media.src;
const tile = "flex flex-col items-center gap-2 rounded-xl p-2.5 text-center hover:bg-chip";

function SideItem({ glyph, active, children, ...props }) {
  return (
    <button aria-current={active || undefined} className={`flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left ${active ? "bg-fill text-white" : "hover:bg-chip"}`} {...props}>
      <Glyph name={glyph} className={`size-4 ${active ? "" : "text-accent"}`} /><span className="truncate">{children}</span>
    </button>
  );
}

function Sidebar({ folder }) {
  const { open, openFolder } = useOS();
  const head = "px-2 pt-3 pb-1 text-xs font-semibold text-muted";
  return (
    <aside className="hidden w-52 shrink-0 overflow-y-auto border-r border-sep bg-sidebar px-2.5 pb-4 @xl:block">
      <h3 className={head}>Favourites</h3>
      <SideItem glyph="folder" active={!folder} onClick={() => openFolder(null)}>All projects</SideItem>
      <SideItem glyph="person" onClick={() => open("about")}>About me</SideItem>
      <SideItem glyph="doc" onClick={() => open("resume")}>Resume</SideItem>
      <SideItem glyph="medal" onClick={() => open("certs")}>Certificates</SideItem>
      <h3 className={head}>Projects</h3>
      {PROJECTS.map((p) => <SideItem key={p.id} glyph="folder" active={folder === p.id} onClick={() => openFolder(p.id)}>{p.title}</SideItem>)}
    </aside>
  );
}

function ProjectFolder({ p }) {
  const { openFile, device } = useOS();
  const files = projectFiles(p);
  const demo = files.find((f) => f.kind === "media");
  return (
    <>
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(100px,1fr))] gap-2 p-4">
        {files.map((f) => (
          <li key={f.id} className="contents">
            <button className={tile} onClick={(e) => openFile(f, originOf(e))}>
              <FileIcon kind={f.kind} glyph={f.glyph} />
              <span className="text-[13px] leading-tight">{f.name}{f.kind === "link" && " ↗"}</span>
            </button>
          </li>
        ))}
      </ul>
      <section aria-label="Preview" className="grid gap-5 border-t border-sep p-5 @2xl:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <button onClick={(e) => openFile(demo, originOf(e))} aria-label={`Open ${p.title} ${demo.name}`} className="group relative aspect-video self-start overflow-hidden rounded-lg bg-black ring-1 ring-sep">
          <img src={thumbOf(p)} alt="" className={`size-full ${p.media.thumb ? "object-cover" : "object-contain"}`} />
          {p.media.type === "youtube" && <span className="absolute inset-0 m-auto grid size-13 place-items-center rounded-full bg-black/65 text-white transition-transform group-hover:scale-110"><Glyph name="play" className="ml-0.5 size-6" /></span>}
        </button>
        <div>
          {device !== "ios" && <h2 className="text-xl font-bold tracking-tight">{p.title}</h2>}
          <p className="mb-2.5 text-muted">{p.subtitle} · {p.dates}</p>
          <div className="mb-4 space-y-2">{p.caption.map((c) => <p key={c}>{c}</p>)}</div>
          <Chips items={p.tags} />
        </div>
      </section>
    </>
  );
}

export default function Finder() {
  const { folder, openFolder } = useOS();
  const project = PROJECTS.find((p) => p.id === folder);
  return (
    <div className="@container h-full">
      <div className="flex h-full">
        <Sidebar folder={folder} />
        <div key={folder} className="min-w-0 flex-1 overflow-y-auto bg-card touch:pb-10">
          {project ? (
            <>
              <button onClick={() => openFolder(null)} className="flex items-center gap-1 px-3 pt-3 text-[13px] font-medium text-accent touch:hidden"><Glyph name="back" className="size-4" />All projects</button>
              <ProjectFolder p={project} />
            </>
          ) : (
            <ul className="grid grid-cols-[repeat(auto-fill,minmax(130px,1fr))] gap-3 p-5">
              {PROJECTS.map((p) => (
                <li key={p.id} className="contents">
                  <button className={tile} onClick={() => openFolder(p.id)}>
                    <FolderIcon className="w-20" />
                    <span><b className="block font-semibold">{p.title}</b><small className="block text-xs text-muted">{p.subtitle}</small></span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

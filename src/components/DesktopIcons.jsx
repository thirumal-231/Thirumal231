import { useRef } from "react";
import { Draggable } from "gsap/Draggable";
import { useGSAP } from "@gsap/react";
import { PROJECTS } from "../data/content";
import { useOS } from "../store";
import { FileIcon, FolderIcon } from "./icons";
import { originOf } from "./useClock";

const cls = "flex w-26 flex-col items-center gap-1.5 rounded-lg p-1.5 text-white hover:bg-white/15";
const label = "text-xs leading-tight font-medium [text-shadow:0_1px_3px_rgba(0,0,0,0.7)]";

/* Click to open, or drag to rearrange. */
export default function DesktopIcons() {
  const root = useRef(null);
  const { open, openFolder } = useOS();

  useGSAP(() => {
    Draggable.create("[data-drag]", { bounds: root.current, dragClickables: true, cursor: "pointer", activeCursor: "grabbing", minimumMovement: 4 });
  }, { scope: root });

  return (
    <nav ref={root} aria-label="Desktop" className="pointer-events-none fixed inset-x-3 top-10 bottom-24 flex items-start justify-between *:pointer-events-auto">
      <div className="flex max-h-full flex-col flex-wrap gap-2">
        {PROJECTS.map((p) => (
          <button key={p.id} data-drag className={cls} onClick={(e) => openFolder(p.id, originOf(e))}>
            <FolderIcon className="w-15" /><span className={label}>{p.title}</span>
          </button>
        ))}
      </div>
      <button data-drag className={cls} onClick={(e) => open("resume", originOf(e))}>
        <FileIcon kind="text" className="h-14" /><span className={label}>Resume</span>
      </button>
    </nav>
  );
}

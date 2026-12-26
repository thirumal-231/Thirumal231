import { RESUME, RESUME_EMBED } from "../data/content";
import { Btn } from "./ui";

export default function Resume({ focused }) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex shrink-0 items-center justify-between gap-3 border-b border-sep px-4 py-2">
        <span className="text-[13px] text-muted">Thirumala Reddy, resume</span>
        <Btn primary href={RESUME}>Open in Google Docs ↗</Btn>
      </div>
      {/* While another window is in front, clicks should focus this one, not land in the document. */}
      <iframe title="Resume" src={RESUME_EMBED} className={`min-h-0 w-full flex-1 bg-white ${focused ? "" : "pointer-events-none"}`} />
    </div>
  );
}

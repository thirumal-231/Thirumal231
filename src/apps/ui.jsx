/* Small building blocks shared by the apps. */
export const Page = ({ children, className = "" }) => <div className={`mx-auto max-w-[760px] px-5 pt-5 pb-10 mac:px-6 mac:pb-8 ${className}`}>{children}</div>;
export const SectionTitle = ({ children }) => <h3 className="mx-1 mt-6 mb-2 text-[13px] font-semibold text-muted first:mt-0">{children}</h3>;
export const Group = ({ children, className = "" }) => <div className={`divide-y divide-sep overflow-hidden rounded-xl bg-card mac:ring-1 mac:ring-sep ${className}`}>{children}</div>;
export const Row = ({ label, children }) => (
  <div className="flex items-center justify-between gap-4 px-4 py-2.5 touch:py-3">
    <span className="shrink-0">{label}</span><span className="text-right text-muted">{children}</span>
  </div>
);
export const Chips = ({ items }) => (
  <ul className="flex flex-wrap gap-1.5">{items.map((t) => <li key={t} className="rounded-full bg-chip px-2.5 py-1 text-[13px]">{t}</li>)}</ul>
);
export function Btn({ primary, href, ...props }) {
  const cls = `inline-flex items-center justify-center rounded-lg px-3.5 py-1.5 font-semibold mac:text-[13px] touch:rounded-full touch:px-4.5 touch:py-2.5 active:opacity-70 ${primary ? "bg-fill text-white" : "bg-chip text-ink"}`;
  return href ? <a className={cls} href={href} target="_blank" rel="noopener" {...props} /> : <button className={cls} {...props} />;
}

import { EDUCATION, EXPERIENCE } from "../data/content";
import { useOS } from "../store";
import { Btn, Chips, Group, Page, SectionTitle } from "./ui";

export default function Experience() {
  const { open } = useOS();
  return (
    <Page>
      <SectionTitle>Work</SectionTitle>
      {EXPERIENCE.map((x) => (
        <article key={x.company} className="rounded-xl bg-card p-4 mac:ring-1 mac:ring-sep">
          <h2 className="text-[19px] font-bold">{x.role}</h2>
          <p>{x.company}</p>
          <p className="text-[13px] text-muted">{x.dates}</p>
          <ul className="my-3 list-disc space-y-2 pl-4.5">{x.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
          <Chips items={x.tags} />
        </article>
      ))}
      <SectionTitle>Education</SectionTitle>
      <Group>
        {EDUCATION.map((e) => (
          <div key={e.title} className="flex items-center justify-between gap-4 px-4 py-3">
            <span><b className="block font-semibold">{e.title}</b><small className="text-[13px] text-muted">{e.place}</small></span>
            <span className="shrink-0 text-muted">{e.dates}</span>
          </div>
        ))}
      </Group>
      <div className="mt-5"><Btn primary onClick={() => open("resume")}>Full resume</Btn></div>
    </Page>
  );
}

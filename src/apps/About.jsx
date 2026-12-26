import { CERTS, PROJECTS } from "../data/content";
import { useOS } from "../store";
import { Btn, Group, Page, Row } from "./ui";

export default function About() {
  const { open } = useOS();
  return (
    <Page className="text-center">
      <img src="/images/avatar.jpg" alt="Thirumala Reddy" width="112" height="112" className="mx-auto mt-1.5 mb-3.5 size-28 rounded-full object-cover ring-2 ring-accent ring-offset-4 ring-offset-canvas" />
      <h1 className="text-[26px] font-bold tracking-tight">Thirumala Reddy</h1>
      <p className="mt-0.5 mb-2.5 text-muted">Full Stack Developer · Backend-focused</p>
      <span className="inline-block rounded-full bg-[#30d158]/15 px-2.5 py-0.5 text-[13px] font-semibold text-good">Open to backend &amp; full stack roles</span>
      <dl className="mt-5 mb-3.5 grid grid-cols-3 divide-x divide-sep rounded-xl bg-card py-3 mac:ring-1 mac:ring-sep">
        {[[PROJECTS.length, "Projects"], ["2+", "Years exp."], [CERTS.length, "Certificates"]].map(([n, l]) => (
          <div key={l} className="flex flex-col-reverse"><dt className="text-xs text-muted">{l}</dt><dd className="text-xl font-bold">{n}</dd></div>
        ))}
      </dl>
      <Group className="text-left">
        <Row label="Location">📍 Chennai, TN · open to remote</Row>
        <Row label="Focus">APIs, realtime systems &amp; the apps on top of them</Row>
        <Row label="Core stack">Node.js · Express · React · PostgreSQL</Row>
        <Row label="Also">MongoDB · WebSockets · AWS</Row>
        <Row label="Off the keyboard">📚 Books, psychology &amp; the mind</Row>
      </Group>
      <p className="mt-4 text-muted">I moved from infra &amp; API work on VR / Unity platforms into product-focused web development. I love building things and helping people.</p>
      <div className="mt-5 flex flex-wrap justify-center gap-2.5">
        <Btn primary onClick={() => open("messages")}>Message me</Btn>
        <Btn onClick={() => open("resume")}>Resume</Btn>
        <Btn onClick={() => open("projects")}>See projects</Btn>
      </div>
    </Page>
  );
}

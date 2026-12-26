import { GITHUB, LINKEDIN } from "./content";

/* Every app: name, plus one of
   - size: opens a window (default [width, height] on macOS)
   - href: opens an external link
   - alias: opens another app, optionally running a terminal command */
export const APPS = {
  projects: { name: "Projects", size: [900, 600] },
  about: { name: "About Me", size: [560, 640] },
  experience: { name: "Experience", size: [620, 600] },
  skills: { name: "Skills", alias: "terminal", run: "skills" },
  certs: { name: "Certificates", size: [640, 520] },
  resume: { name: "Resume", size: [780, 680] },
  messages: { name: "Messages", size: [440, 620] },
  terminal: { name: "Terminal", size: [700, 470] },
  settings: { name: "Settings", size: [540, 600] },
  github: { name: "GitHub", href: GITHUB },
  linkedin: { name: "LinkedIn", href: LINKEDIN },
};

// Windows for files opened from a project folder. They belong to Projects.
export const FILE_WINDOWS = {
  text: { size: [500, 440] },
  media: { size: [780, 480] },
};

export const LAYOUT = {
  macDock: ["projects", "about", "experience", "certs", "resume", "messages", "terminal", "settings", "|", "github", "linkedin"],
  touchDock: ["projects", "messages", "terminal", "about"],
  touchGrid: ["experience", "skills", "certs", "resume", "settings", "github", "linkedin"],
};

/* The files shown inside a project's folder. */
export function projectFiles(p) {
  const video = p.media.type === "youtube";
  const files = [
    { id: `${p.id}/about`, kind: "text", name: "about.txt", project: p.id },
    { id: `${p.id}/demo`, kind: "media", name: p.media.file || (video ? "demo.mp4" : "demo.gif"), project: p.id },
  ];
  for (const l of p.links) {
    if (l.label === "Watch demo") continue; // same video as demo.mp4
    files.push({ id: `${p.id}/${l.label}`, kind: "link", name: l.label, href: l.href, glyph: l.label === "Source" ? "github" : "globe" });
  }
  return files;
}

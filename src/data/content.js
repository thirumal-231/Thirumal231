// All portfolio content lives here. Edit this file to change what the site says.

export const RESUME = "https://docs.google.com/document/d/1CYB0zvuk7xomRb77S1RDyZBhJagk4_tEqp1qv1VP0u4/edit?usp=sharing";
// Google Docs can show a read-only copy inside a window at /preview.
export const RESUME_EMBED = RESUME.replace(/\/edit.*$/, "/preview");
export const EMAIL = "isireddy.tr@gmail.com";
export const GITHUB = "https://github.com/thirumal-231";
export const LINKEDIN = "https://www.linkedin.com/in/thirumala231/";

const yt = (id) => ({ type: "youtube", id, thumb: `https://i.ytimg.com/vi/${id}/hqdefault.jpg` });

export const PROJECTS = [
  {
    id: "doculens",
    title: "DocuLens",
    subtitle: "Evaluated RAG pipeline",
    dates: "Sep 2026",
    media: { type: "image", src: "/images/doculens-pipeline.svg", file: "pipeline.svg", alt: "DocuLens pipeline: a PDF is split into chunks, embedded with Gemini and stored in pgvector; a question is embedded, matched by cosine distance and answered as a stream." },
    caption: [
      "End-to-end RAG platform using PostgreSQL (pgvector) and Gemini. It indexes technical product manuals and streams grounded answers to questions about them.",
      "Benchmarked retrieval depth across top-k settings, cutting time to first token by 18% and overall generation latency by 11%.",
      "Automated evaluation with LangSmith and LLM-as-a-judge on a 20-sample golden test set: 100% retrieval recall, 95% faithfulness and 85% factual correctness.",
      "Nested tracing across embedding, SQL and streaming separates model API latency from sub-10ms database lookups.",
    ],
    tags: ["Node.js", "Express", "PostgreSQL", "pgvector", "Gemini", "LangSmith", "Docker"],
    links: [{ label: "Source", href: "https://github.com/thirumal-231/rag-document-qa", primary: true }],
  },
  {
    id: "tru-kanban",
    title: "Tru Kanban",
    subtitle: "Realtime collaborative board",
    dates: "Jan 2026 – Feb 2026",
    media: yt("ckxhCyL6JTw"),
    caption: [
      "Full-stack Kanban app with drag-and-drop boards and optimistic TanStack Query updates for a snappy UI.",
      "Socket.io lets you invite friends and collaborate on the same board in real time.",
      "Gemini AI helps correct or write your tasks for you.",
    ],
    tags: ["Node.js", "Express", "PostgreSQL", "DrizzleORM", "Socket.io", "React", "TanStack Query", "DnD Kit", "Gemini AI", "Tailwind CSS"],
    links: [
      { label: "Watch demo", href: "https://youtu.be/ckxhCyL6JTw", primary: true },
      { label: "Source", href: "https://github.com/thirumal-231/collaborative-kanban-be" },
    ],
  },
  {
    id: "natours",
    title: "Natours",
    subtitle: "Tour booking platform",
    dates: "Jun 2025 – Jul 2025",
    media: yt("1rJR_dsgbL4"),
    caption: [
      "Full-stack tour booking platform built on Node.js & Express following MVC, with Stripe payments for online checkout.",
      "Responsive React front end: React Query for server state, Redux Toolkit for client state, React Router for navigation.",
    ],
    tags: ["Node.js", "Express", "MongoDB", "Stripe", "React", "Redux Toolkit", "React Query", "Tailwind CSS"],
    links: [
      { label: "Live site", href: "https://natours.trustudios.in/", primary: true },
      { label: "Source", href: "https://github.com/thirumal-231/Natours" },
    ],
  },
  {
    id: "tru-pomodoro",
    title: "Tru Pomodoro",
    subtitle: "Focus timer",
    dates: "Side project",
    media: { type: "image", src: "/images/trupomodoro.gif" },
    caption: [
      "👀 Saw this design online and recreated it as practice.",
      "📱 Fully responsive, and ⏱️ the focus / break cycle runs one after the other.",
    ],
    tags: ["HTML", "CSS", "JavaScript"],
    links: [
      { label: "Live site", href: "https://thirumal-231.github.io/Pomodoro/", primary: true },
      { label: "Source", href: "https://github.com/thirumal-231/Pomodoro" },
    ],
  },
  {
    id: "tru-do",
    title: "Tru Do",
    subtitle: "My first CRUD app",
    dates: "Side project",
    media: { type: "image", src: "/images/tru-do.gif" },
    caption: [
      "🎉 My first fully working CRUD app: create, read, update and delete todos.",
      "🗂️ MongoDB for storage, 🌐 server-side rendering with EJS.",
    ],
    tags: ["Node.js", "Express", "MongoDB", "EJS", "Tailwind CSS"],
    links: [{ label: "Source", href: "https://github.com/thirumal-231/Tru-Do", primary: true }],
  },
  {
    id: "qr-code-generator",
    title: "QR Code Generator",
    subtitle: "URL → downloadable QR",
    dates: "Side project",
    media: { type: "image", src: "/images/qrcodegenerator.gif" },
    caption: [
      "🏗️ A small Express app that turns any URL into a downloadable PNG QR code.",
      "📦 Built with the qr-image package and EJS templates.",
    ],
    tags: ["Node.js", "Express", "EJS", "qr-image"],
    links: [{ label: "Source", href: "https://github.com/thirumal-231/qr-code-generator", primary: true }],
  },
];

export const EXPERIENCE = [
  {
    role: "Associate Developer",
    company: "Novac Technology Solutions",
    dates: "Aug 2024 – Present · Remote",
    points: [
      "Designed backend systems that store and serve 3D asset data through REST APIs, consumed by a Unity VR client — a customer-support training platform for Punjab National Bank.",
      "Built and deployed REST APIs and WebSocket services in Node.js for realtime data sync and third-party Text-to-Speech integration, used by bank employees in an enterprise VR training app.",
    ],
    tags: ["Node.js", "REST", "WebSockets", "Unity", "TTS"],
  },
];

export const EDUCATION = [
  { title: "B.Tech, Mechanical Engineering", place: "RGUKT Ongole", dates: "2019 – 2023" },
  { title: "Pre-University Course", place: "RGUKT Ongole", dates: "2017 – 2019" },
];

export const SKILLS = [
  { group: "Backend & Databases", emoji: "🗄️", items: ["Node.js", "Express.js", "PostgreSQL", "MongoDB", "Mongoose", "Drizzle ORM", "WebSockets"] },
  { group: "Frontend", emoji: "🎨", items: ["React", "Redux Toolkit", "React Query", "Tailwind CSS"] },
  { group: "Languages", emoji: "💬", items: ["JavaScript", "Python", "Java", "C#", "SQL"] },
  { group: "Cloud, DevOps & Tools", emoji: "☁️", items: ["AWS", "Docker", "Vercel", "Netlify", "Jest", "Postman", "Git", "JIRA"] },
  { group: "AI & LLM tools", emoji: "🤖", items: ["Claude", "Gemini", "Cursor", "Ollama"] },
];

export const CERTS = [
  { title: "Claude Code in Action", by: "Anthropic", year: "2026", logo: "/images/certs/anthropic.jpg", href: "https://verify.skilljar.com/c/8kmkaetdoucr" },
  { title: "Become A Prompt Engineer", by: "Educative", year: "2025", logo: "/images/certs/educative.jpeg", href: "https://www.educative.io/verify-certificate/nZp3lECrqy4PWv9nDsPDl0NxlGnWsQ" },
  { title: "Career Essentials in GitHub", by: "LinkedIn Learning", year: "2025", logo: "/images/certs/github.png", href: "https://www.linkedin.com/learning/certificates/3f96825f9cc5acf280d2cef1064d95b39c0068971f184f552ef0571bba815921" },
  { title: "Career Essentials in Generative AI", by: "LinkedIn Learning", year: "2025", logo: "/images/certs/microsoft.png", href: "https://www.linkedin.com/learning/certificates/a1b5204c18b53ca22c3727de2084766a66a0d7079225b3cae634e7d6b6820fd2" },
];

export const SOCIALS = [
  { label: "Email", glyph: "mail", value: EMAIL, href: `mailto:${EMAIL}` },
  { label: "WhatsApp", glyph: "whatsapp", value: "Chat on WhatsApp", href: "https://wa.me/919182037368?text=Hey%20Thirumal" },
  { label: "LinkedIn", glyph: "linkedin", value: "in/thirumala231", href: LINKEDIN },
  { label: "GitHub", glyph: "github", value: "thirumal-231", href: GITHUB },
  { label: "X (Twitter)", glyph: "x", value: "@thirumal_0231", href: "https://x.com/thirumal_0231" },
  { label: "Instagram", glyph: "instagram", value: "@thirumal_231", href: "https://www.instagram.com/thirumal_231/" },
  { label: "YouTube", glyph: "youtube", value: "@thirumal-231", href: "https://youtube.com/@thirumal-231" },
];

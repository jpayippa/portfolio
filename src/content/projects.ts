export type Project = {
  id: string;
  title: string;
  context: string;
  summary: string;
  stack: string[];
  /** Optional link to source code or a live site. */
  href?: string;
  /** Text for the link. Defaults to "View source". */
  hrefLabel?: string;
};

export const projects: Project[] = [
  {
    id: "fuelledger",
    title: "FuelLedger",
    context: "Personal project",
    summary:
      "A self-hosted app for tracking what the family's cars cost. Version 2 reads receipts with AI, falling back to Tesseract OCR, and handles multi-page receipts, PDFs and phone photos. It flags duplicates, forecasts spending against a budget, converts US receipts to Canadian dollars at the Bank of Canada rate for that day, and keeps an edit history. It runs on my home server, reachable over Tailscale.",
    stack: ["React", "Vite", "Tailwind", "FastAPI", "SQLite", "Tesseract OCR"],
    href: "https://github.com/jpayippa/FuelLedger",
  },
  {
    id: "church-site",
    title: "St. Shmuni Church website",
    context: "Volunteer project",
    summary:
      "The website for St. Shmuni Syriac Orthodox Church in Windsor. Every piece of content is editable from a CMS, pages are available in English and Malayalam, and it works well on phones. It's self-hosted and served through a Cloudflare tunnel.",
    stack: ["Next.js", "Payload CMS", "TypeScript", "Cloudflare Tunnel"],
    href: "https://stssocwindsor.joelps.dev",
    hrefLabel: "Visit site",
  },
  {
    id: "home-server",
    title: "Home server and AI agents",
    context: "Personal project",
    summary:
      "A home server where I run AI coding agents, Claude Code and Codex, under supervision to build, test and deploy my own projects, along with the apps I self-host.",
    stack: ["Linux", "Docker", "Claude Code", "Codex", "Tailscale"],
  },
  {
    id: "crowsnest",
    title: "crowsnest",
    context: "Personal project",
    summary:
      "A read-only terminal dashboard for keeping an eye on AI coding-agent workers, their validation pipelines, CI queues and host health. My version builds on Tyler Friesen's crowsnest and adds support for a remote fleet.",
    stack: ["Rust", "ratatui"],
    href: "https://github.com/jpayippa/crowsnest-fleet",
  },
  {
    id: "techpulse",
    title: "TechPulse",
    context: "Personal project",
    summary: "A self-hosted pipeline that turns technology news into videos automatically.",
    stack: ["Python"],
  },
  {
    id: "task-click-status",
    title: "Task Click Status",
    context: "Obsidian plugin",
    summary:
      "Click a task to complete it, double-click to cancel it, or right-click to mark it in progress, deferred and more.",
    stack: ["JavaScript", "Obsidian API"],
    href: "https://github.com/jpayippa/task-click-status",
  },
  {
    id: "we-ai",
    title: "WE.AI",
    context: "Capstone, Western University",
    summary:
      "An AI assistant that answers questions about Western using the university's own web pages. I led the backend: fine-tuning Mistral 7B, building the retrieval pipeline, and serving it from Google Cloud.",
    stack: ["Python", "Mistral 7B", "RAG", "Vertex AI", "Node.js"],
    href: "https://github.com/jpayippa/WE.AI",
  },
  {
    id: "this-site",
    title: "This site",
    context: "Personal project",
    summary:
      "Statically exported with Next.js and served from Firebase Hosting. Every change is linted, type-checked and tested in CI before it deploys.",
    stack: ["Next.js", "TypeScript", "Tailwind", "Firebase", "GitHub Actions"],
    href: "https://github.com/jpayippa/portfolio",
  },
];

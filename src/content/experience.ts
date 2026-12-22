export type Role = {
  id: string;
  title: string;
  org: string;
  /** ISO year-month, used for sorting and the <time> element. */
  start: string;
  end?: string;
  note: string;
};

export const experience: Role[] = [
  {
    id: "ufna",
    title: "IT Developer",
    org: "Universal Fabricating North America",
    start: "2026-03",
    note: "Building internal apps for the plant, reports and dashboards for finance, and leading IT projects.",
  },
  {
    id: "western",
    title: "Bachelor of Engineering, Software Engineering",
    org: "Western University",
    start: "2020-09",
    end: "2025-04",
    note: "Capstone: WE.AI, an AI assistant for the university.",
  },
  {
    id: "summit",
    title: "Full-stack Web App Intern",
    org: "Summit SKS Limited",
    start: "2023-05",
    end: "2023-08",
    note: "Built React features and Firebase and API integrations for a web app, working remotely.",
  },
];

export const earlier =
  "Before and during university I worked in retail and food service, including three years at Tim Hortons where I ran shifts as a supervisor.";

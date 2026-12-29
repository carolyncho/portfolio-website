// Everything the homepage says lives here. Replace the placeholder text.

export type Project = {
  title: string;
  summary: string;
  year: string;
  role: string;
  /** Where the card goes. Leave out and the card is shown without a link. */
  href?: string;
  /** A file in /public, e.g. "/projects/one.jpg". Leave out for a drawn cover. */
  image?: { src: string; alt: string };
};

export type SiteLink = { label: string; href: string };

export const site = {
  name: "Carolyn Cho",
  intro:
    "One or two sentences on what you make, who you make it for, and what you are looking for next.",
  description: "Selected work by Carolyn Cho.",
};

export const projects: Project[] = [
  {
    title: "Project one",
    summary: "What it is and what changed because of it.",
    year: "Year",
    role: "Your role",
  },
  {
    title: "Project two",
    summary: "What it is and what changed because of it.",
    year: "Year",
    role: "Your role",
  },
  {
    title: "Project three",
    summary: "What it is and what changed because of it.",
    year: "Year",
    role: "Your role",
  },
  {
    title: "Project four",
    summary: "What it is and what changed because of it.",
    year: "Year",
    role: "Your role",
  },
  {
    title: "Project five",
    summary: "What it is and what changed because of it.",
    year: "Year",
    role: "Your role",
  },
  {
    title: "Project six",
    summary: "What it is and what changed because of it.",
    year: "Year",
    role: "Your role",
  },
];

export const about = {
  paragraphs: [
    "Start with what you do now and the kind of problems you like working on. Two or three sentences is plenty.",
    "Then how you got here: past work, training, or the unexpected turn that shaped how you think.",
    "End with something outside work, so people have an easy way to start a conversation.",
  ],
  facts: [
    { label: "Based in", value: "Your city" },
    { label: "Currently", value: "Your role or status" },
    { label: "Works with", value: "Your main skills or tools" },
  ],
};

// Add an email with { label: "Email", href: "mailto:you@example.com" }.
export const links: SiteLink[] = [
  { label: "GitHub", href: "https://github.com/carolyncho" },
];

// Projects for the home page carousel, the /work archive and one page each at /work/[id].
// Replace the three samples with real work. See HANDOVER.md for image sizes.

export interface Project {
  /** URL slug: /work/<id> */
  id: string;
  title: string;
  year: string;
  /** Used for the archive tabs. Projects with the same category are grouped. */
  category: string;
  /** One line under the title on cards, e.g. "Lead developer — Acme Inc." */
  role: string;
  /** One sentence for cards, search results and link previews */
  description: string;
  client: string;
  tools: string[];
  /** Who else worked on it. Leave empty to hide the row. */
  team: string;
  /** One-sentence headline at the top of the story */
  headline: string;
  /** Two or three paragraphs */
  body: string[];
  /** Accent colour for the reading progress bar on the project page */
  accent: string;
  /** false hides the project from the home page carousel; it still appears in /work */
  featured: boolean;
  /** Live site. Leave empty when it's offline; the page then shows "Link down". */
  link: string;
  /** Optional line shown under the title, e.g. who owns the brand content */
  note?: string;
  /** Desktop screenshots, 16:10 (e.g. 1600×1000). The first one is the cover. */
  desktopImages: string[];
  /** Phone screenshots, roughly 9:19.5 (e.g. 780×1688) */
  mobileImages: string[];
}

export const projects: Project[] = [
  {
    id: "sample-platform",
    title: "Sample Platform",
    year: "2025",
    category: "Web applications",
    role: "Design and development — Sample Client",
    description: "Placeholder: a web application for a growing business.",
    client: "Sample Client",
    tools: ["Next.js", "TypeScript", "PostgreSQL"],
    team: "Placeholder: built with the client's in-house product team.",
    headline:
      "Placeholder: one sentence that names the problem the client brought.",
    body: [
      "Placeholder: who the client is and what they needed. Two or three sentences.",
      "Placeholder: what was built, how, and one real figure that shows the result.",
    ],
    accent: "#2b4cff",
    featured: true,
    link: "https://example.com",
    desktopImages: [
      "/placeholder/project-1-desktop-1.png",
      "/placeholder/project-1-desktop-2.png",
    ],
    mobileImages: [
      "/placeholder/project-1-mobile-1.png",
      "/placeholder/project-1-mobile-2.png",
    ],
  },
  {
    id: "sample-dashboard",
    title: "Sample Dashboard",
    year: "2025",
    category: "Internal tools",
    role: "Full-stack development — Sample Client",
    description: "Placeholder: an internal dashboard with live data.",
    client: "Sample Client",
    tools: ["Next.js", "Tailwind CSS", "Three.js"],
    team: "",
    headline:
      "Placeholder: one sentence that names the problem the client brought.",
    body: [
      "Placeholder: who the client is and what they needed. Two or three sentences.",
      "Placeholder: what was built, how, and one real figure that shows the result.",
    ],
    accent: "#13a36b",
    featured: true,
    link: "",
    desktopImages: [
      "/placeholder/project-2-desktop-1.png",
      "/placeholder/project-2-desktop-2.png",
    ],
    mobileImages: [
      "/placeholder/project-2-mobile-1.png",
      "/placeholder/project-2-mobile-2.png",
    ],
  },
  {
    id: "sample-website",
    title: "Sample Website",
    year: "2024",
    category: "Websites",
    role: "Development — Sample Agency",
    description: "Placeholder: a fast, multilingual company website.",
    client: "Sample Agency",
    tools: ["Next.js", "next-intl", "Tailwind CSS"],
    team: "Placeholder: design by Sample Agency.",
    headline:
      "Placeholder: one sentence that names the problem the client brought.",
    body: [
      "Placeholder: who the client is and what they needed. Two or three sentences.",
      "Placeholder: what was built, how, and one real figure that shows the result.",
    ],
    accent: "#e2571e",
    featured: true,
    link: "https://example.com",
    note: "Placeholder: all brand content shown here belongs to Sample Agency.",
    desktopImages: [
      "/placeholder/project-3-desktop-1.png",
      "/placeholder/project-3-desktop-2.png",
    ],
    mobileImages: [
      "/placeholder/project-3-mobile-1.png",
      "/placeholder/project-3-mobile-2.png",
    ],
  },
];

export const categories = Array.from(
  new Set(projects.map((project) => project.category)),
);

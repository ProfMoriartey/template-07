export interface Project {
  id: string
  title: string
  description: string
  content: string
  tags: string[]
  color: string
  display: boolean
  link: string
  desktopImages: string[]
  mobileImages: string[]
}

// Sample projects: replace with real work. `color` is the Tailwind class shown on hover.
// `display: false` hides a project from the home page grid.
export const projects: Project[] = [
  {
    id: "sample-platform",
    title: "Sample Platform",
    description: "Placeholder: a web application for a growing business.",
    content:
      "Placeholder: the client, the problem, what was built and the result. Two or three sentences with one real figure.",
    tags: ["Next.js", "TypeScript", "PostgreSQL"],
    color: "bg-blue-600",
    display: true,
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
    description: "Placeholder: an internal dashboard with live data.",
    content:
      "Placeholder: the client, the problem, what was built and the result. Two or three sentences with one real figure.",
    tags: ["Next.js", "Tailwind CSS", "Three.js"],
    color: "bg-green-600",
    display: true,
    link: "https://example.com",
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
    description: "Placeholder: a fast, multilingual company website.",
    content:
      "Placeholder: the client, the problem, what was built and the result. Two or three sentences with one real figure.",
    tags: ["Next.js", "Next-Intl", "Tailwind CSS"],
    color: "bg-orange-600",
    display: true,
    link: "https://example.com",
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

// Studio details used across the site. Replace every value before launch (see HANDOVER.md).
// Empty social hrefs are hidden instead of rendering a dead link.

export const site = {
  name: "Studio Name",
  url: "https://example.com",
  email: "hello@example.com",
  tagline: "Software Engineering Studio",
  description:
    "Studio Name designs, builds and runs web applications for companies that need them to be fast, secure and easy to change.",

  hero: {
    // The first word of the top-left label cycles through these every 5 seconds: [Software Studio}
    roles: ["Software", "Product", "Platform"],
    roleSuffix: "Studio",
    welcome: "Welcome to the studio",
    // Code line in the top right. Hovering it scrambles `value` into `hoverValue`.
    code: {
      prefix: "design + code =",
      value: "undefined",
      hoverValue: "shipped",
    },
    headline: "We build software that keeps working after launch.",
    intro:
      "Placeholder: one or two sentences on who the studio is, where it works from and who it works for.",
    // Shown next to the cursor over the 3D shape
    shapeHint: "Drag to rotate",
  },

  // Two words that slide in from the edges of the preloader
  loaderWords: ["Engineering", "Studio"],

  footer: {
    headline: "Let's build something that lasts.",
    text: "Tell us what you're planning and we'll reply within two working days. Or follow what we're building on the channels below.",
    // Rendered as `studio.isAvailable = true;`. Set to false when you're fully booked.
    available: true,
  },

  social: [
    { label: "LinkedIn", href: "" },
    { label: "GitHub", href: "" },
    { label: "X", href: "" },
  ],
};

// Main navigation. Contact is a button in the header that opens the contact panel.
export const navLinks = [
  { label: "Services", href: "/#services" },
  { label: "Work", href: "/work" },
  { label: "Studio", href: "/#studio" },
];

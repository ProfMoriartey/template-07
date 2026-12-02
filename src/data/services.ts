// Services shown on the home page board. Each one is a node on the diagram.
// `x` and `y` place the node on the board in percent; `links` draws lines to other nodes by id.
// Replace the copy; keep between 4 and 8 services so the board stays readable.

export interface Service {
  id: string;
  /** Two-digit number shown large when the service is selected */
  number: string;
  /** Short label on the node */
  label: string;
  title: string;
  description: string;
  /** Two small facts under the description */
  facts: { label: string; value: string }[];
  x: number;
  y: number;
  links: string[];
}

export const services: Service[] = [
  {
    id: "discovery",
    number: "01",
    label: "Discovery",
    title: "Product Discovery",
    description:
      "Placeholder: workshops, user interviews and a technical audit that end in a written scope, a plan and a fixed estimate.",
    facts: [
      { label: "Layer", value: "Planning" },
      { label: "Typical length", value: "2 weeks" },
    ],
    x: 18,
    y: 16,
    links: ["interface", "apps"],
  },
  {
    id: "interface",
    number: "02",
    label: "Interface",
    title: "Interface Design",
    description:
      "Placeholder: accessible interfaces designed in the browser, tested with real users and handed over as a component library.",
    facts: [
      { label: "Layer", value: "Client" },
      { label: "Since", value: "2019" },
    ],
    x: 50,
    y: 16,
    links: ["apps"],
  },
  {
    id: "apps",
    number: "04",
    label: "Web apps",
    title: "Web Applications",
    description:
      "Placeholder: full-stack applications with typed APIs, tests and deploy previews on every change.",
    facts: [
      { label: "Layer", value: "Application" },
      { label: "Since", value: "2018" },
    ],
    x: 34,
    y: 42,
    links: ["api", "data"],
  },
  {
    id: "mobile",
    number: "05",
    label: "Mobile",
    title: "Mobile Apps",
    description:
      "Placeholder: cross-platform apps that share code and types with the web product.",
    facts: [
      { label: "Layer", value: "Client" },
      { label: "Since", value: "2021" },
    ],
    x: 82,
    y: 16,
    links: ["api"],
  },
  {
    id: "api",
    number: "07",
    label: "APIs",
    title: "APIs and Integrations",
    description:
      "Placeholder: payment, CRM and ERP integrations, and public APIs with documentation your partners can use.",
    facts: [
      { label: "Layer", value: "Service" },
      { label: "Since", value: "2018" },
    ],
    x: 70,
    y: 42,
    links: ["data", "cloud"],
  },
  {
    id: "data",
    number: "08",
    label: "Data",
    title: "Data and Search",
    description:
      "Placeholder: database design, migrations, search and reporting that stay fast as the data grows.",
    facts: [
      { label: "Layer", value: "Storage" },
      { label: "Since", value: "2019" },
    ],
    x: 50,
    y: 68,
    links: ["cloud"],
  },
  {
    id: "cloud",
    number: "10",
    label: "Cloud",
    title: "Cloud Infrastructure",
    description:
      "Placeholder: infrastructure as code, monitoring and backups, set up so your team can run it without us.",
    facts: [
      { label: "Layer", value: "Platform" },
      { label: "Since", value: "2020" },
    ],
    x: 26,
    y: 86,
    links: ["care"],
  },
  {
    id: "care",
    number: "11",
    label: "Care",
    title: "Maintenance and Support",
    description:
      "Placeholder: updates, security patches and an agreed response time, with a monthly report of what changed.",
    facts: [
      { label: "Layer", value: "Operations" },
      { label: "Response", value: "Next working day" },
    ],
    x: 74,
    y: 86,
    links: [],
  },
];

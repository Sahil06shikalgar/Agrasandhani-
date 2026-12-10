export type Status = "Available" | "Beta" | "Coming Soon" | "Planned" | "Placeholder";

export const navProduct = [
  { label: "Notebooks", href: "/notebooks", desc: "Capture notes in a paper-like writing space." },
  { label: "PDF workspace", href: "/pdf-workspace", desc: "Read, annotate and compare documents side by side." },
  { label: "Knowledge graph", href: "/knowledge-graph", desc: "See how notes, cases and ideas connect." },
  { label: "AI assistant", href: "/ai", desc: "Ask questions with source-linked answers." },
];

export const navSolutions = [
  { label: "For lawyers", href: "/solutions/lawyers", desc: "An Indian legal workspace from document to argument." },
  { label: "For students", href: "/solutions/students", desc: "Study, revise and connect coursework." },
  { label: "For doctors", href: "/solutions/doctors", desc: "Organise clinical reading and reference notes." },
  { label: "For writers", href: "/solutions/writers", desc: "Draft, research and structure long-form work." },
  { label: "For researchers", href: "/solutions/researchers", desc: "Build a connected literature and evidence trail." },
];

export const navMore = [
  { label: "Features", href: "/features" },
  { label: "Pricing", href: "/pricing" },
  { label: "Security", href: "/security" },
  { label: "Templates", href: "/templates" },
  { label: "Downloads", href: "/downloads" },
  { label: "Developers", href: "/developers" },
];

export const footerColumns = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "/features" },
      { label: "Notebooks", href: "/notebooks" },
      { label: "PDF workspace", href: "/pdf-workspace" },
      { label: "Knowledge graph", href: "/knowledge-graph" },
      { label: "AI assistant", href: "/ai" },
      { label: "Downloads", href: "/downloads" },
      { label: "Changelog", href: "/changelog" },
      { label: "Roadmap", href: "/roadmap" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "For lawyers", href: "/solutions/lawyers" },
      { label: "For students", href: "/solutions/students" },
      { label: "For doctors", href: "/solutions/doctors" },
      { label: "For writers", href: "/solutions/writers" },
      { label: "For researchers", href: "/solutions/researchers" },
    ],
  },
  {
    title: "Legal workspace",
    links: [
      { label: "Legal research", href: "/legal-research" },
      { label: "Case management", href: "/case-management" },
      { label: "Court tracking", href: "/court-tracking" },
      { label: "Evidence", href: "/evidence" },
      { label: "Arguments", href: "/arguments" },
      { label: "Cross-examination", href: "/cross-examination" },
      { label: "Court coverage", href: "/court-coverage" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Blog", href: "/blog" },
      { label: "Help", href: "/help" },
      { label: "Contact", href: "/contact" },
      { label: "Security", href: "/security" },
      { label: "Status", href: "/status" },
      { label: "Integrations", href: "/integrations" },
    ],
  },
];

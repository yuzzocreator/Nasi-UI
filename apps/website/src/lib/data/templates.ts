export type Template = {
  id: string;
  name: string;
  description: string;
  category: string;
  tags: string[];
  featured?: boolean;
};

export const templateCategories = [
  "All",
  "Dashboard",
  "Marketing",
  "Auth",
  "E-commerce",
  "App",
] as const;

export const templates: Template[] = [
  {
    id: "saas-dashboard",
    name: "SaaS Dashboard",
    description: "Analytics dashboard with sidebar navigation, charts, and data tables.",
    category: "Dashboard",
    tags: ["analytics", "sidebar"],
    featured: true,
  },
  {
    id: "startup-landing",
    name: "Startup Landing",
    description: "Hero-driven marketing page with feature grid and pricing section.",
    category: "Marketing",
    tags: ["landing", "hero"],
    featured: true,
  },
  {
    id: "auth-flow",
    name: "Auth Flow",
    description: "Sign in, sign up, and password reset with split layout.",
    category: "Auth",
    tags: ["login", "signup"],
  },
  {
    id: "settings-panel",
    name: "Settings Panel",
    description: "Multi-section settings with tabs and form validation.",
    category: "App",
    tags: ["settings", "forms"],
  },
  {
    id: "product-catalog",
    name: "Product Catalog",
    description: "E-commerce grid with filters, cart drawer, and checkout.",
    category: "E-commerce",
    tags: ["shop", "catalog"],
    featured: true,
  },
  {
    id: "docs-site",
    name: "Documentation Site",
    description: "Docs layout with sidebar nav, search, and code blocks.",
    category: "Marketing",
    tags: ["docs", "content"],
  },
  {
    id: "kanban-board",
    name: "Kanban Board",
    description: "Drag-and-drop task board with columns and card details.",
    category: "App",
    tags: ["tasks", "drag"],
  },
  {
    id: "portfolio",
    name: "Creative Portfolio",
    description: "Minimal portfolio with project grid and case study pages.",
    category: "Marketing",
    tags: ["portfolio", "creative"],
  },
];

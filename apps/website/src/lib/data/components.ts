export type ComponentItem = {
  id: string;
  name: string;
  description: string;
  category: string;
  tags: string[];
  status: "stable" | "beta" | "new";
};

export const componentCategories = [
  "All",
  "Layout",
  "Forms",
  "Feedback",
  "Navigation",
  "Data Display",
  "Overlay",
] as const;

export const components: ComponentItem[] = [
  {
    id: "button",
    name: "Button",
    description: "Trigger actions with accessible, composable button variants.",
    category: "Forms",
    tags: ["interactive", "cta"],
    status: "stable",
  },
  {
    id: "card",
    name: "Card",
    description: "Surface content in structured, elevated containers.",
    category: "Layout",
    tags: ["container", "surface"],
    status: "stable",
  },
  {
    id: "dialog",
    name: "Dialog",
    description: "Modal overlays for focused tasks and confirmations.",
    category: "Overlay",
    tags: ["modal", "overlay"],
    status: "stable",
  },
  {
    id: "input",
    name: "Input",
    description: "Text fields with consistent focus and validation states.",
    category: "Forms",
    tags: ["form", "text"],
    status: "stable",
  },
  {
    id: "select",
    name: "Select",
    description: "Dropdown selection with keyboard navigation built in.",
    category: "Forms",
    tags: ["form", "dropdown"],
    status: "stable",
  },
  {
    id: "tabs",
    name: "Tabs",
    description: "Organize content into switchable panels.",
    category: "Navigation",
    tags: ["navigation", "panels"],
    status: "stable",
  },
  {
    id: "toast",
    name: "Toast",
    description: "Non-blocking notifications that stack gracefully.",
    category: "Feedback",
    tags: ["notification", "alert"],
    status: "stable",
  },
  {
    id: "badge",
    name: "Badge",
    description: "Compact labels for status, counts, and metadata.",
    category: "Data Display",
    tags: ["label", "status"],
    status: "stable",
  },
  {
    id: "avatar",
    name: "Avatar",
    description: "User identity with image fallbacks and group stacking.",
    category: "Data Display",
    tags: ["user", "profile"],
    status: "stable",
  },
  {
    id: "dropdown-menu",
    name: "Dropdown Menu",
    description: "Contextual menus with nested items and shortcuts.",
    category: "Navigation",
    tags: ["menu", "context"],
    status: "stable",
  },
  {
    id: "command",
    name: "Command",
    description: "Command palette for power-user navigation.",
    category: "Navigation",
    tags: ["search", "palette"],
    status: "beta",
  },
  {
    id: "data-table",
    name: "Data Table",
    description: "Sortable, filterable tables for dense data views.",
    category: "Data Display",
    tags: ["table", "data"],
    status: "beta",
  },
  {
    id: "chart",
    name: "Chart",
    description: "Composable chart primitives built on Recharts.",
    category: "Data Display",
    tags: ["visualization", "analytics"],
    status: "new",
  },
  {
    id: "calendar",
    name: "Calendar",
    description: "Date picker and range selection components.",
    category: "Forms",
    tags: ["date", "picker"],
    status: "stable",
  },
  {
    id: "sheet",
    name: "Sheet",
    description: "Slide-over panels for secondary workflows.",
    category: "Overlay",
    tags: ["drawer", "panel"],
    status: "stable",
  },
  {
    id: "alert",
    name: "Alert",
    description: "Inline messages for errors, warnings, and info.",
    category: "Feedback",
    tags: ["message", "inline"],
    status: "stable",
  },
];

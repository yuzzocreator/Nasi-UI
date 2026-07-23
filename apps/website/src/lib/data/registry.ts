export type RegistryItem = {
  name: string;
  type: "component" | "block" | "hook" | "theme";
  description: string;
  dependencies: string[];
  files: number;
};

export const registryItems: RegistryItem[] = [
  {
    name: "button",
    type: "component",
    description: "Displays a button or a component that looks like a button.",
    dependencies: ["@radix-ui/react-slot", "class-variance-authority"],
    files: 1,
  },
  {
    name: "card",
    type: "component",
    description: "Displays a card with header, content, and footer.",
    dependencies: [],
    files: 1,
  },
  {
    name: "dialog",
    type: "component",
    description: "A window overlaid on either the primary window or another dialog window.",
    dependencies: ["@radix-ui/react-dialog"],
    files: 1,
  },
  {
    name: "login-01",
    type: "block",
    description: "A simple login form with email and password fields.",
    dependencies: ["button", "input", "card", "label"],
    files: 1,
  },
  {
    name: "dashboard-01",
    type: "block",
    description: "A dashboard layout with sidebar, header, and main content area.",
    dependencies: ["button", "card", "avatar", "dropdown-menu"],
    files: 3,
  },
  {
    name: "use-media-query",
    type: "hook",
    description: "React hook for responsive media query matching.",
    dependencies: [],
    files: 1,
  },
  {
    name: "theme-default",
    type: "theme",
    description: "Default NasiUI theme with slate palette and blue accent.",
    dependencies: [],
    files: 1,
  },
  {
    name: "theme-midnight",
    type: "theme",
    description: "Deep dark theme with electric blue highlights.",
    dependencies: [],
    files: 1,
  },
];

export const registryTypes = ["All", "component", "block", "hook", "theme"] as const;

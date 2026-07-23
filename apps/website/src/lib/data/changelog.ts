export type ChangelogEntry = {
  version: string;
  date: string;
  title: string;
  changes: {
    type: "feature" | "fix" | "improvement" | "breaking";
    description: string;
  }[];
};

export const changelog: ChangelogEntry[] = [
  {
    version: "0.3.0",
    date: "2026-03-20",
    title: "Chart components and theme builder",
    changes: [
      { type: "feature", description: "Added Chart component with bar, line, and area variants" },
      { type: "feature", description: "Visual theme builder with JSON export" },
      { type: "improvement", description: "Improved dark mode contrast for muted text" },
      { type: "fix", description: "Fixed Dialog focus trap on nested modals" },
    ],
  },
  {
    version: "0.2.0",
    date: "2026-02-28",
    title: "Command palette and data table",
    changes: [
      { type: "feature", description: "Command component with fuzzy search" },
      { type: "feature", description: "Data Table with sorting and column visibility" },
      { type: "feature", description: "Sheet component for slide-over panels" },
      { type: "improvement", description: "Reduced bundle size by 12% through tree-shaking" },
    ],
  },
  {
    version: "0.1.0",
    date: "2026-02-01",
    title: "Initial release",
    changes: [
      { type: "feature", description: "Core components: Button, Card, Dialog, Input, Select" },
      { type: "feature", description: "CLI for scaffolding components and themes" },
      { type: "feature", description: "Registry with copy-paste installation" },
      { type: "feature", description: "Dark mode support via CSS variables" },
    ],
  },
];

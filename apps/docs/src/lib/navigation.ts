export type DocNavItem = {
  title: string;
  slug: string;
  description?: string;
};

export type DocNavSection = {
  title: string;
  items: DocNavItem[];
};

export const docsNav: DocNavSection[] = [
  {
    title: "Getting Started",
    items: [
      {
        title: "Introduction",
        slug: "introduction",
        description: "What NasiUI is and why teams use it.",
      },
      {
        title: "Installation",
        slug: "installation",
        description: "Set up NasiUI in a new or existing project.",
      },
    ],
  },
  {
    title: "Tools",
    items: [
      {
        title: "CLI",
        slug: "cli",
        description: "All NasiUI CLI commands and options.",
      },
    ],
  },
  {
    title: "Components",
    items: [
      {
        title: "Overview",
        slug: "components",
        description: "Browse the NasiUI component library.",
      },
      { title: "Button", slug: "components/button" },
      { title: "Card", slug: "components/card" },
      { title: "Dialog", slug: "components/dialog" },
      { title: "Input", slug: "components/input" },
      { title: "Tabs", slug: "components/tabs" },
      { title: "Accordion", slug: "components/accordion" },
      { title: "Table", slug: "components/table" },
      { title: "Combobox", slug: "components/combobox" },
      { title: "Multi Select", slug: "components/multi-select" },
      { title: "Data Table", slug: "components/data-table" },
      { title: "Search Input", slug: "components/search-input" },
      { title: "Login Form", slug: "components/login-form" },
      { title: "Carousel", slug: "components/carousel" },
      { title: "Resizable", slug: "components/resizable" },
      { title: "Admin Shell", slug: "components/admin-shell" },
      { title: "Number Input", slug: "components/number-input" },
      { title: "Password Input", slug: "components/password-input" },
      { title: "Tag Input", slug: "components/tag-input" },
      { title: "Rating", slug: "components/rating" },
      { title: "Banner", slug: "components/banner" },
      { title: "Metric Card", slug: "components/metric-card" },
      { title: "Copy Button", slug: "components/copy-button" },
      { title: "Page Header", slug: "components/page-header" },
      { title: "Sidebar", slug: "components/sidebar" },
      { title: "Form", slug: "components/form" },
      { title: "Toast", slug: "components/toast" },
      { title: "Command", slug: "components/command" },
    ],
  },
  {
    title: "Design System",
    items: [
      { title: "Themes", slug: "themes" },
      { title: "Templates", slug: "templates" },
      { title: "Animations", slug: "animations" },
      { title: "Registry", slug: "registry" },
    ],
  },
  {
    title: "Build",
    items: [
      { title: "AI Builder", slug: "ai-builder" },
      { title: "Playground", slug: "playground" },
    ],
  },
  {
    title: "Guides",
    items: [
      { title: "Accessibility", slug: "accessibility" },
      { title: "Best Practices", slug: "best-practices" },
      { title: "Migration Guide", slug: "migration-guide" },
      { title: "Changelog", slug: "changelog" },
    ],
  },
];

export const allDocItems: DocNavItem[] = docsNav.flatMap((section) => section.items);

export function getAdjacentDocs(slug: string) {
  const index = allDocItems.findIndex((item) => item.slug === slug);
  if (index === -1) return { prev: null, next: null };

  return {
    prev: index > 0 ? allDocItems[index - 1]! : null,
    next: index < allDocItems.length - 1 ? allDocItems[index + 1]! : null,
  };
}

export function findDocItem(slug: string) {
  return allDocItems.find((item) => item.slug === slug);
}

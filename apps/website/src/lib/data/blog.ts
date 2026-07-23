export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string;
  author: string;
  readTime: string;
  category: string;
  content: string[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "introducing-nasiui",
    title: "Introducing NasiUI: A New Standard for React Components",
    description:
      "We're launching NasiUI — an open-source component library built for the modern web, with copy-paste simplicity and production-grade quality.",
    date: "2026-03-15",
    author: "NasiUI Team",
    readTime: "5 min read",
    category: "Announcement",
    content: [
      "Today we're excited to introduce NasiUI, a new open-source UI framework designed for React and Next.js developers who want beautiful interfaces without the bloat.",
      "NasiUI follows the copy-and-paste philosophy: you own the code. Every component lives in your project, fully customizable and free from vendor lock-in.",
      "Built with accessibility at its core, NasiUI components are tested against WCAG 2.1 guidelines and work seamlessly with keyboard navigation and screen readers.",
      "We've spent months refining the developer experience — from CLI scaffolding to a visual theme builder, everything is designed to get you from idea to production faster.",
      "NasiUI is MIT licensed and ready for your next project. Star us on GitHub and join the community.",
    ],
  },
  {
    slug: "theming-with-css-variables",
    title: "Theming with CSS Variables: How NasiUI Handles Design Tokens",
    description:
      "Deep dive into NasiUI's theming architecture — CSS variables, dark mode, and the visual theme builder.",
    date: "2026-03-08",
    author: "Sarah Chen",
    readTime: "8 min read",
    category: "Engineering",
    content: [
      "Design tokens are the foundation of a consistent UI system. NasiUI uses CSS custom properties as the single source of truth for colors, spacing, and typography.",
      "Every theme is a set of variables that cascade through components. Switch themes at runtime without re-rendering — just update the root class.",
      "Dark mode isn't an afterthought. We use oklch color space for perceptually uniform transitions between light and dark palettes.",
      "The visual theme builder lets you tweak colors and border radius, then export a JSON config you can drop into your project.",
      "This approach keeps bundle sizes small while giving you full control over every visual detail.",
    ],
  },
  {
    slug: "building-accessible-components",
    title: "Building Accessible Components from the Ground Up",
    description:
      "Our approach to accessibility: Radix primitives, semantic HTML, and automated testing.",
    date: "2026-02-22",
    author: "Marcus Rivera",
    readTime: "6 min read",
    category: "Accessibility",
    content: [
      "Accessibility isn't a feature you bolt on at the end — it's a design constraint from day one.",
      "NasiUI builds on Radix UI primitives, which handle the hard parts: focus management, ARIA attributes, and keyboard interactions.",
      "We complement Radix with semantic HTML, visible focus indicators, and sufficient color contrast in both light and dark modes.",
      "Every component ships with usage guidelines that cover common accessibility pitfalls and recommended patterns.",
      "Our CI pipeline runs automated axe-core checks on every pull request to catch regressions before they ship.",
    ],
  },
  {
    slug: "ai-powered-component-generation",
    title: "AI-Powered Component Generation: What's Coming",
    description:
      "A preview of NasiUI's AI Builder — describe what you need, get production-ready components.",
    date: "2026-02-10",
    author: "NasiUI Team",
    readTime: "4 min read",
    category: "Product",
    content: [
      "We're building an AI Builder that understands NasiUI's component patterns and design language.",
      "Describe a UI in natural language — 'a settings page with profile photo upload and notification toggles' — and get scaffolded code that follows our conventions.",
      "The AI doesn't generate arbitrary HTML. It composes from NasiUI primitives, ensuring consistency and accessibility out of the box.",
      "Early access is coming soon. Join the waitlist to be among the first to try it.",
    ],
  },
];

export function getPostBySlug(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}

import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import { CodeBlock } from "./code-block";

export const mdxComponents: MDXComponents = {
  h1: ({ children }) => <h1>{children}</h1>,
  h2: ({ children }) => <h2>{children}</h2>,
  h3: ({ children }) => <h3>{children}</h3>,
  a: ({ href, children }) => {
    const isExternal = href?.startsWith("http");
    if (isExternal) {
      return (
        <a href={href} target="_blank" rel="noreferrer">
          {children}
        </a>
      );
    }
    return <Link href={href ?? "#"}>{children}</Link>;
  },
  pre: ({ children }) => {
    const child = children as React.ReactElement<{
      className?: string;
      children?: React.ReactNode;
    }>;
    if (child?.props?.className?.includes("language-")) {
      return (
        <CodeBlock className={child.props.className}>{child.props.children}</CodeBlock>
      );
    }
    return <pre>{children}</pre>;
  },
  code: ({ children, className }) => {
    if (className?.includes("language-")) {
      return <code className={className}>{children}</code>;
    }
    return <code>{children}</code>;
  },
  Callout: ({
    title,
    children,
    type = "info",
  }: {
    title?: string;
    children: React.ReactNode;
    type?: "info" | "warning" | "tip";
  }) => {
    const styles = {
      info: "border-primary/30 bg-primary/5",
      warning: "border-destructive/30 bg-destructive/5",
      tip: "border-emerald-500/30 bg-emerald-500/5",
    };

    return (
      <div className={`my-6 rounded-xl border p-4 ${styles[type]}`}>
        {title ? <p className="mb-2 font-semibold">{title}</p> : null}
        <div className="text-sm leading-relaxed [&>p:last-child]:mb-0">{children}</div>
      </div>
    );
  },
  Steps: ({ children }: { children: React.ReactNode }) => (
    <div className="my-6 space-y-4 [&>div]:rounded-xl [&>div]:border [&>div]:border-border [&>div]:p-4">
      {children}
    </div>
  ),
  Step: ({ title, children }: { title: string; children: React.ReactNode }) => (
    <div>
      <p className="mb-2 font-semibold">{title}</p>
      <div className="text-sm leading-relaxed [&>p:last-child]:mb-0">{children}</div>
    </div>
  ),
};

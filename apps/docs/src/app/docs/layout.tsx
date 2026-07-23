import { DocsShell } from "@/components/docs-shell";
import { getSearchIndex } from "@/lib/docs";

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  const searchItems = getSearchIndex();

  return <DocsShell searchItems={searchItems}>{children}</DocsShell>;
}

import Link from "next/link";
import { BookOpen, ExternalLink } from "lucide-react";
import { DocsSearch, type SearchItem } from "./docs-search";
import { DocsSidebar } from "./docs-sidebar";
import { ThemeToggle } from "./theme-toggle";

export function DocsShell({
  children,
  searchItems,
}: {
  children: React.ReactNode;
  searchItems: SearchItem[];
}) {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-[1400px] items-center gap-4 px-4 lg:px-6">
          <Link href="/docs/introduction" className="flex items-center gap-2 font-semibold">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <BookOpen className="h-4 w-4" />
            </span>
            <span>
              NasiUI <span className="text-muted-foreground">Docs</span>
            </span>
          </Link>
          <div className="hidden flex-1 justify-center md:flex">
            <DocsSearch items={searchItems} />
          </div>
          <div className="ml-auto flex items-center gap-2">
            <Link
              href="http://localhost:3002"
              target="_blank"
              className="hidden items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground sm:inline-flex"
            >
              Playground
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <ThemeToggle />
          </div>
        </div>
        <div className="border-t border-border px-4 py-3 md:hidden">
          <DocsSearch items={searchItems} />
        </div>
      </header>

      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-8 px-4 py-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:px-6">
        <aside className="hidden lg:block">
          <div className="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto pr-4">
            <DocsSidebar />
          </div>
        </aside>
        <main className="min-w-0">{children}</main>
      </div>
    </div>
  );
}

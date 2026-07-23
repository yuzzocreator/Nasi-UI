import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { DocNavItem } from "@/lib/navigation";

export function DocPager({
  prev,
  next,
}: {
  prev: DocNavItem | null;
  next: DocNavItem | null;
}) {
  if (!prev && !next) return null;

  return (
    <div className="mt-12 grid gap-4 border-t border-border pt-8 sm:grid-cols-2">
      {prev ? (
        <Link
          href={`/docs/${prev.slug}`}
          className="group flex flex-col rounded-xl border border-border p-4 transition-colors hover:bg-accent/50"
        >
          <span className="mb-1 flex items-center gap-1 text-xs text-muted-foreground">
            <ChevronLeft className="h-3.5 w-3.5" />
            Previous
          </span>
          <span className="font-medium group-hover:text-primary">{prev.title}</span>
        </Link>
      ) : (
        <div />
      )}
      {next ? (
        <Link
          href={`/docs/${next.slug}`}
          className="group flex flex-col items-end rounded-xl border border-border p-4 text-right transition-colors hover:bg-accent/50 sm:col-start-2"
        >
          <span className="mb-1 flex items-center gap-1 text-xs text-muted-foreground">
            Next
            <ChevronRight className="h-3.5 w-3.5" />
          </span>
          <span className="font-medium group-hover:text-primary">{next.title}</span>
        </Link>
      ) : null}
    </div>
  );
}

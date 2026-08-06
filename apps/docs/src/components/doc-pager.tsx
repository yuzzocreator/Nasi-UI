import Link from 'next/link'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { DocNavItem } from '@/lib/navigation'

export function DocPager({ prev, next }: { prev: DocNavItem | null; next: DocNavItem | null }) {
  if (!prev && !next) return null

  return (
    <div className="border-border mt-12 grid gap-4 border-t pt-8 sm:grid-cols-2">
      {prev ? (
        <Link
          href={`/docs/${prev.slug}`}
          className="group border-border hover:bg-accent/50 flex flex-col rounded-xl border p-4 transition-colors"
        >
          <span className="text-muted-foreground mb-1 flex items-center gap-1 text-xs">
            <ChevronLeft className="h-3.5 w-3.5" />
            Previous
          </span>
          <span className="group-hover:text-primary font-medium">{prev.title}</span>
        </Link>
      ) : (
        <div />
      )}
      {next ? (
        <Link
          href={`/docs/${next.slug}`}
          className="group border-border hover:bg-accent/50 flex flex-col items-end rounded-xl border p-4 text-right transition-colors sm:col-start-2"
        >
          <span className="text-muted-foreground mb-1 flex items-center gap-1 text-xs">
            Next
            <ChevronRight className="h-3.5 w-3.5" />
          </span>
          <span className="group-hover:text-primary font-medium">{next.title}</span>
        </Link>
      ) : null}
    </div>
  )
}

import type { Metadata } from "next";
import { changelog } from "@/lib/data/changelog";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Changelog",
  description: "See what's new in NasiUI. Release notes and version history.",
};

const typeLabels = {
  feature: { label: "Feature", variant: "default" as const },
  fix: { label: "Fix", variant: "success" as const },
  improvement: { label: "Improvement", variant: "secondary" as const },
  breaking: { label: "Breaking", variant: "warning" as const },
};

export default function ChangelogPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <div className="mb-10">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Changelog</h1>
        <p className="mt-3 text-muted-foreground">
          New features, improvements, and fixes in every release.
        </p>
      </div>

      <div className="space-y-12">
        {changelog.map((entry) => (
          <div key={entry.version} className="relative border-l border-border pl-6">
            <div className="absolute top-0 -left-1.5 h-3 w-3 rounded-full border-2 border-primary bg-background" />
            <div className="flex flex-wrap items-baseline gap-3">
              <h2 className="text-xl font-semibold">v{entry.version}</h2>
              <span className="text-sm text-muted-foreground">{formatDate(entry.date)}</span>
            </div>
            <p className="mt-1 text-muted-foreground">{entry.title}</p>
            <ul className="mt-4 space-y-2">
              {entry.changes.map((change, i) => (
                <li key={i} className="flex items-start gap-2 text-sm">
                  <Badge variant={typeLabels[change.type].variant} className="mt-0.5 shrink-0">
                    {typeLabels[change.type].label}
                  </Badge>
                  <span>{change.description}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import { ComponentGallery } from "@/components/component-gallery";
import { componentStats } from "@/lib/data/components";

export const metadata: Metadata = {
  title: "Components",
  description: "Browse the NasiUI component library. Copy-paste React components for your next project.",
};

export default function ComponentsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="mb-10">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Components</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Production-ready components built with Radix UI and Tailwind CSS. Search, filter, and copy
          what you need.
        </p>
        <p className="mt-4 text-sm text-muted-foreground">
          {componentStats.total} in catalog · {componentStats.stable} stable · {componentStats.beta}{" "}
          beta · {componentStats.planned} planned
        </p>
      </div>
      <ComponentGallery />
    </div>
  );
}

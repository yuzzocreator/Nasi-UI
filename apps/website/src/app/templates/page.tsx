import type { Metadata } from "next";
import { TemplateGallery } from "@/components/template-gallery";

export const metadata: Metadata = {
  title: "Templates",
  description: "Full-page templates built with NasiUI. Dashboards, landing pages, auth flows, and more.",
};

export default function TemplatesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="mb-10">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Templates</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Start from a complete layout. Clone, customize, and ship in minutes.
        </p>
      </div>
      <TemplateGallery />
    </div>
  );
}

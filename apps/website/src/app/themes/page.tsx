import type { Metadata } from "next";
import { ThemeBuilder } from "@/components/theme-builder";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Themes",
  description: "Customize NasiUI themes with CSS variables. Visual theme builder with JSON export.",
};

const presetThemes = [
  { name: "Default", description: "Cool slate with electric blue accent", active: true },
  { name: "Midnight", description: "Deep dark with high contrast", active: false },
  { name: "Paper", description: "Warm light theme for content-heavy apps", active: false },
];

export default function ThemesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="mb-10">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Themes</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          NasiUI themes are CSS variables. Switch presets or build your own with the visual editor below.
        </p>
      </div>

      <div className="mb-12 grid gap-4 sm:grid-cols-3">
        {presetThemes.map((theme) => (
          <Card
            key={theme.name}
            className={`border-border/60 ${theme.active ? "border-primary/40 ring-1 ring-primary/20" : ""}`}
          >
            <CardHeader className="pb-2">
              <CardTitle className="text-base">{theme.name}</CardTitle>
              <CardDescription>{theme.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-1">
                <div className="h-6 w-6 rounded-full bg-[oklch(0.11_0.015_260)]" />
                <div className="h-6 w-6 rounded-full bg-[oklch(0.68_0.17_255)]" />
                <div className="h-6 w-6 rounded-full bg-[oklch(0.96_0.005_260)]" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <ThemeBuilder />
    </div>
  );
}

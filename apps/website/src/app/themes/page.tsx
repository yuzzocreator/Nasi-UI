import type { Metadata } from "next";
import { ThemeBuilder } from "@/components/theme-builder";
import { ThemePresetsGrid } from "@/components/theme-presets-grid";
import { themePresets } from "@nasiui/themes";

export const metadata: Metadata = {
  title: "Themes",
  description: "Customize NasiUI themes with CSS variables. Visual theme builder with JSON export.",
};

export default function ThemesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="mb-10">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Themes</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          NasiUI ships with {themePresets.length} theme presets. Switch presets or build your own with
          the visual editor below.
        </p>
      </div>

      <ThemePresetsGrid />

      <ThemeBuilder />
    </div>
  );
}

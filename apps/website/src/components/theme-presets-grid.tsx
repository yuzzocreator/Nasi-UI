"use client";

import { themePresets } from "@nasiui/themes";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function ThemePresetsGrid({ activeTheme = "light" }: { activeTheme?: string }) {
  return (
    <div className="mb-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {themePresets.map((theme) => {
        const primary = theme.colors.primary;
        const background = theme.colors.background;
        const accent = theme.colors.accent;

        return (
          <Card
            key={theme.name}
            className={cn(
              "border-border/60 transition-colors",
              activeTheme === theme.name && "border-primary/40 ring-1 ring-primary/20",
            )}
          >
            <CardHeader className="pb-2">
              <CardTitle className="text-base">{theme.label}</CardTitle>
              <CardDescription>{theme.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-1">
                <div
                  className="h-6 w-6 rounded-full border border-border/40"
                  style={{ background: `hsl(${background})` }}
                  title="Background"
                />
                <div
                  className="h-6 w-6 rounded-full border border-border/40"
                  style={{ background: `hsl(${primary})` }}
                  title="Primary"
                />
                <div
                  className="h-6 w-6 rounded-full border border-border/40"
                  style={{ background: `hsl(${accent})` }}
                  title="Accent"
                />
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

"use client";

import { Copy, Download } from "lucide-react";
import { useCallback, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type ThemeConfig = {
  primary: string;
  background: string;
  foreground: string;
  radius: string;
};

const defaultTheme: ThemeConfig = {
  primary: "#3b82f6",
  background: "#0a0a0f",
  foreground: "#fafafa",
  radius: "0.5rem",
};

export function ThemeBuilder() {
  const [theme, setTheme] = useState<ThemeConfig>(defaultTheme);
  const [copied, setCopied] = useState(false);

  const exportJson = useMemo(
    () => ({
      name: "custom-theme",
      colors: {
        primary: theme.primary,
        background: theme.background,
        foreground: theme.foreground,
      },
      radius: theme.radius,
    }),
    [theme],
  );

  const handleCopy = useCallback(async () => {
    await navigator.clipboard.writeText(JSON.stringify(exportJson, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [exportJson]);

  const handleDownload = useCallback(() => {
    const blob = new Blob([JSON.stringify(exportJson, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "nasiui-theme.json";
    a.click();
    URL.revokeObjectURL(url);
  }, [exportJson]);

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <Card className="border-border/60">
        <CardHeader>
          <CardTitle>Customize</CardTitle>
          <CardDescription>Adjust colors and border radius, then export your theme.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {(
            [
              { key: "primary", label: "Primary" },
              { key: "background", label: "Background" },
              { key: "foreground", label: "Foreground" },
            ] as const
          ).map(({ key, label }) => (
            <div key={key} className="flex items-center gap-3">
              <label className="w-24 text-sm text-muted-foreground">{label}</label>
              <input
                type="color"
                value={theme[key]}
                onChange={(e) => setTheme((t) => ({ ...t, [key]: e.target.value }))}
                className="h-9 w-12 cursor-pointer rounded border border-border bg-transparent"
              />
              <Input
                value={theme[key]}
                onChange={(e) => setTheme((t) => ({ ...t, [key]: e.target.value }))}
                className="flex-1 font-mono text-xs"
              />
            </div>
          ))}
          <div className="flex items-center gap-3">
            <label className="w-24 text-sm text-muted-foreground">Radius</label>
            <input
              type="range"
              min="0"
              max="1"
              step="0.125"
              value={parseFloat(theme.radius)}
              onChange={(e) =>
                setTheme((t) => ({ ...t, radius: `${e.target.value}rem` }))
              }
              className="flex-1"
            />
            <span className="w-16 text-right font-mono text-xs text-muted-foreground">
              {theme.radius}
            </span>
          </div>
          <div className="flex gap-2 pt-2">
            <Button size="sm" onClick={handleCopy}>
              <Copy className="h-3.5 w-3.5" />
              {copied ? "Copied!" : "Copy JSON"}
            </Button>
            <Button size="sm" variant="outline" onClick={handleDownload}>
              <Download className="h-3.5 w-3.5" />
              Download
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card
        className="overflow-hidden border-border/60"
        style={
          {
            "--preview-primary": theme.primary,
            "--preview-bg": theme.background,
            "--preview-fg": theme.foreground,
            "--preview-radius": theme.radius,
          } as React.CSSProperties
        }
      >
        <CardHeader>
          <CardTitle>Preview</CardTitle>
          <CardDescription>See your theme applied to sample components.</CardDescription>
        </CardHeader>
        <CardContent>
          <div
            className="rounded-xl border p-6"
            style={{
              backgroundColor: theme.background,
              color: theme.foreground,
              borderRadius: theme.radius,
              borderColor: `${theme.foreground}20`,
            }}
          >
            <p className="text-sm font-medium">Sample Card</p>
            <p className="mt-1 text-xs opacity-60">Preview of your custom theme tokens.</p>
            <div className="mt-4 flex gap-2">
              <button
                className="px-3 py-1.5 text-xs font-medium text-white"
                style={{
                  backgroundColor: theme.primary,
                  borderRadius: theme.radius,
                }}
              >
                Primary
              </button>
              <button
                className="border px-3 py-1.5 text-xs font-medium"
                style={{
                  borderColor: `${theme.foreground}30`,
                  borderRadius: theme.radius,
                  color: theme.foreground,
                }}
              >
                Outline
              </button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

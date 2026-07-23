"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Play,
  Share2,
  Sparkles,
} from "lucide-react";
import { PreviewErrorBoundary } from "./preview-error-boundary";
import { ThemeToggle } from "./theme-toggle";
import { compilePreview } from "@/lib/compiler";
import { buildShareUrl, exportCode, readStateFromUrl } from "@/lib/share";
import { cn } from "@/lib/utils";
import { getPreset, presets } from "@/presets/index";

export function PlaygroundApp() {
  const initialPreset = presets[0]!;
  const [presetId, setPresetId] = useState(initialPreset.id);
  const [code, setCode] = useState(initialPreset.code);
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState(false);
  const [runtimeError, setRuntimeError] = useState<string | null>(null);

  useEffect(() => {
    const fromUrl = readStateFromUrl();
    if (fromUrl) {
      setPresetId(fromUrl.preset);
      setCode(fromUrl.code);
    }
  }, []);

  const { PreviewComponent, compileError } = useMemo(() => {
    try {
      return { PreviewComponent: compilePreview(code), compileError: null as string | null };
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to compile preview.";
      return { PreviewComponent: null, compileError: message };
    }
  }, [code]);

  useEffect(() => {
    setRuntimeError(null);
  }, [code]);

  function handlePresetChange(id: string) {
    const preset = getPreset(id);
    setPresetId(preset.id);
    setCode(preset.code);
  }

  async function handleCopy() {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  async function handleShare() {
    const url = buildShareUrl({ code, preset: presetId });
    await navigator.clipboard.writeText(url);
    setShared(true);
    window.history.replaceState({}, "", url);
    window.setTimeout(() => setShared(false), 2000);
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-[1600px] items-center gap-4 px-4 lg:px-6">
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Sparkles className="h-4 w-4" />
            </span>
            NasiUI Playground
          </Link>
          <div className="ml-auto flex items-center gap-2">
            <Link
              href="http://localhost:3001/docs/introduction"
              target="_blank"
              className="hidden items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground sm:inline-flex"
            >
              Docs
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1600px] gap-4 p-4 lg:grid-cols-2 lg:p-6">
        <section className="flex min-h-[520px] flex-col overflow-hidden rounded-2xl border border-border bg-card">
          <div className="flex flex-wrap items-center gap-2 border-b border-border p-3">
            <div className="flex flex-wrap gap-1.5">
              {presets.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handlePresetChange(preset.id)}
                  className={cn(
                    "rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
                    presetId === preset.id
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:text-foreground",
                  )}
                >
                  {preset.name}
                </button>
              ))}
            </div>
            <div className="ml-auto flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs transition-colors hover:bg-accent"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? "Copied" : "Copy"}
              </button>
              <button
                type="button"
                onClick={() => exportCode(code, `${presetId}.tsx`)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs transition-colors hover:bg-accent"
              >
                <Download className="h-3.5 w-3.5" />
                Export
              </button>
              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs transition-colors hover:bg-accent"
              >
                {shared ? <Check className="h-3.5 w-3.5" /> : <Share2 className="h-3.5 w-3.5" />}
                {shared ? "Link copied" : "Share"}
              </button>
            </div>
          </div>
          <textarea
            value={code}
            onChange={(event) => setCode(event.target.value)}
            spellCheck={false}
            className="min-h-[420px] flex-1 resize-none bg-[oklch(0.1_0.015_260)] p-4 font-mono text-[13px] leading-relaxed text-white/90 outline-none dark:bg-[oklch(0.06_0.015_260)]"
            aria-label="Component code editor"
          />
        </section>

        <section className="flex min-h-[520px] flex-col overflow-hidden rounded-2xl border border-border bg-card">
          <div className="flex items-center gap-2 border-b border-border px-4 py-3 text-sm text-muted-foreground">
            <Play className="h-4 w-4" />
            Live preview
          </div>
          <div className="flex flex-1 items-center justify-center p-6">
            <motion.div
              key={code}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="w-full"
            >
              {compileError || runtimeError ? (
                <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
                  <p className="font-medium">{compileError ? "Compile error" : "Preview error"}</p>
                  <pre className="mt-2 overflow-x-auto whitespace-pre-wrap font-mono text-xs opacity-90">
                    {compileError ?? runtimeError}
                  </pre>
                </div>
              ) : PreviewComponent ? (
                <PreviewErrorBoundary onError={setRuntimeError}>
                  <PreviewComponent />
                </PreviewErrorBoundary>
              ) : null}
            </motion.div>
          </div>
        </section>
      </div>
    </div>
  );
}

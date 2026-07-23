"use client";

import { ArrowRight, Sparkles, Wand2 } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const demoPrompts = [
  "A settings page with profile photo upload and notification toggles",
  "Dashboard with sidebar, stats cards, and a data table",
  "Login form with email, password, and social auth buttons",
  "Pricing section with three tiers and feature comparison",
];

const demoOutput = `export function SettingsPage() {
  return (
    <div className="max-w-2xl space-y-6">
      <ProfileSection />
      <NotificationToggles />
      <Button>Save changes</Button>
    </div>
  );
}`;

export function AiBuilderDemo() {
  const [prompt, setPrompt] = useState(demoPrompts[0] ?? "");
  const [generating, setGenerating] = useState(false);
  const [showOutput, setShowOutput] = useState(false);

  const handleGenerate = () => {
    setGenerating(true);
    setShowOutput(false);
    setTimeout(() => {
      setGenerating(false);
      setShowOutput(true);
    }, 1500);
  };

  return (
    <>
      <div className="grid gap-8 lg:grid-cols-2">
        <Card className="border-border/60">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Wand2 className="h-4 w-4 text-primary" />
              Prompt
            </CardTitle>
            <CardDescription>Describe the UI you want to build.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              rows={4}
              className="w-full resize-none rounded-lg border border-input bg-transparent px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              placeholder="Describe your component..."
            />
            <div className="flex flex-wrap gap-2">
              {demoPrompts.map((p) => (
                <button
                  key={p}
                  onClick={() => setPrompt(p)}
                  className="rounded-md border border-border px-2 py-1 text-xs text-muted-foreground transition-colors hover:border-primary/30 hover:text-foreground"
                >
                  {p.slice(0, 40)}...
                </button>
              ))}
            </div>
            <Button onClick={handleGenerate} disabled={generating} className="w-full">
              {generating ? "Generating..." : "Generate Component"}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </CardContent>
        </Card>

        <Card className="border-border/60">
          <CardHeader>
            <CardTitle className="text-base">Output</CardTitle>
            <CardDescription>NasiUI-compliant React component code.</CardDescription>
          </CardHeader>
          <CardContent>
            {showOutput ? (
              <motion.pre
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="overflow-x-auto rounded-lg bg-muted/50 p-4 font-mono text-xs leading-relaxed"
              >
                {demoOutput}
              </motion.pre>
            ) : (
              <div className="flex min-h-[200px] items-center justify-center rounded-lg border border-dashed border-border text-sm text-muted-foreground">
                {generating ? "Composing from NasiUI primitives..." : "Generated code will appear here"}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="mt-16 text-center">
        <p className="text-sm text-muted-foreground">
          AI Builder is in early development.{" "}
          <Link href="/pricing" className="text-primary hover:underline">
            Join the Pro waitlist
          </Link>{" "}
          for early access.
        </p>
      </div>
    </>
  );
}

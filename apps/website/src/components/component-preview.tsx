"use client";

import { motion, useMotionValue, useTransform, animate } from "motion/react";
import { useEffect, useRef } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const previews = [
  { label: "Buttons", content: "buttons" as const },
  { label: "Form", content: "form" as const },
  { label: "Cards", content: "cards" as const },
  { label: "Badges", content: "badges" as const },
];

function PreviewContent({ type }: { type: (typeof previews)[number]["content"] }) {
  switch (type) {
    case "buttons":
      return (
        <div className="flex flex-wrap gap-2">
          <Button size="sm">Default</Button>
          <Button size="sm" variant="secondary">
            Secondary
          </Button>
          <Button size="sm" variant="outline">
            Outline
          </Button>
          <Button size="sm" variant="ghost">
            Ghost
          </Button>
        </div>
      );
    case "form":
      return (
        <div className="space-y-2">
          <Input placeholder="Search components..." />
          <div className="flex gap-2">
            <Input placeholder="Email" className="flex-1" />
            <Button size="sm">Submit</Button>
          </div>
        </div>
      );
    case "cards":
      return (
        <div className="grid grid-cols-2 gap-2">
          {[1, 2].map((i) => (
            <Card key={i} className="border-border/60">
              <CardContent className="p-3">
                <div className="h-2 w-12 rounded bg-muted" />
                <div className="mt-2 h-2 w-full rounded bg-muted/60" />
                <div className="mt-1 h-2 w-3/4 rounded bg-muted/40" />
              </CardContent>
            </Card>
          ))}
        </div>
      );
    case "badges":
      return (
        <div className="flex flex-wrap gap-2">
          <Badge>Default</Badge>
          <Badge variant="success">Stable</Badge>
          <Badge variant="warning">Beta</Badge>
          <Badge variant="secondary">New</Badge>
        </div>
      );
  }
}

export function ComponentPreviewStrip() {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const opacity = useTransform(x, [-100, 0, 100], [0.6, 1, 0.6]);

  useEffect(() => {
    const controls = animate(x, [0, -20, 0], {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut",
    });
    return () => controls.stop();
  }, [x]);

  return (
    <section className="border-y border-border/60 bg-muted/30 py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="mb-6 text-center text-sm text-muted-foreground">
          Live component previews — built with NasiUI primitives
        </p>
        <div ref={ref} className="flex gap-4 overflow-x-auto pb-2 scrollbar-none">
          {previews.map((preview, i) => (
            <motion.div
              key={preview.label}
              style={{ opacity: i === 0 ? opacity : 1 }}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="min-w-[280px] flex-shrink-0"
            >
              <Card className="border-border/60 bg-card/80 backdrop-blur-sm">
                <CardContent className="p-4">
                  <p className="mb-3 text-xs font-medium text-muted-foreground">{preview.label}</p>
                  <PreviewContent type={preview.content} />
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

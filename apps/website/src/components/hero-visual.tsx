"use client";

import { Bell, Search, Settings, User } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export function HeroVisual() {
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <div className="glow-border relative overflow-hidden rounded-2xl border border-border/80 bg-card/50 backdrop-blur-sm">
      <div className="shimmer absolute inset-0 pointer-events-none" aria-hidden />

      {/* Mock app chrome */}
      <div className="flex items-center gap-2 border-b border-border/60 px-4 py-3">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-500/60" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-500/60" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/60" />
        </div>
        <div className="ml-2 flex-1">
          <div className="mx-auto max-w-[200px] rounded-md bg-muted/60 px-3 py-1 text-center text-[10px] text-muted-foreground">
            app.nasiui.dev
          </div>
        </div>
      </div>

      <div className="p-4 sm:p-6">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <User className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-medium">Dashboard</p>
              <p className="text-xs text-muted-foreground">Welcome back</p>
            </div>
          </div>
          <div className="flex gap-1">
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <Search className="h-3.5 w-3.5" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <Bell className="h-3.5 w-3.5" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <Settings className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <Card className="border-border/60 bg-background/60">
            <CardHeader className="p-4 pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm">Quick Actions</CardTitle>
                <Badge variant="success">Live</Badge>
              </div>
              <CardDescription className="text-xs">Interactive component preview</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2 p-4 pt-0">
              <Button size="sm">Primary</Button>
              <Button size="sm" variant="secondary">
                Secondary
              </Button>
              <Button size="sm" variant="outline">
                Outline
              </Button>
              <Button size="sm" variant="ghost">
                Ghost
              </Button>
            </CardContent>
          </Card>

          <Card className="border-border/60 bg-background/60">
            <CardHeader className="p-4 pb-2">
              <CardTitle className="text-sm">Form Elements</CardTitle>
              <CardDescription className="text-xs">Inputs with focus states</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2 p-4 pt-0">
              <Input placeholder="Email address" />
              <Button size="sm" className="w-full" onClick={() => setDialogOpen(true)}>
                Open Dialog
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Dialog mock overlay */}
      {dialogOpen && (
        <motion.div
          className="absolute inset-0 flex items-center justify-center bg-background/60 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setDialogOpen(false)}
        >
          <motion.div
            className="mx-4 w-full max-w-sm rounded-xl border border-border bg-card p-6 shadow-2xl"
            initial={{ opacity: 0, scale: 0.95, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-base font-semibold">Confirm action</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              This dialog is rendered with NasiUI primitives. Click outside or cancel to close.
            </p>
            <div className="mt-4 flex justify-end gap-2">
              <Button variant="outline" size="sm" onClick={() => setDialogOpen(false)}>
                Cancel
              </Button>
              <Button size="sm" onClick={() => setDialogOpen(false)}>
                Continue
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}

"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { templateCategories, templates } from "@/lib/data/templates";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export function TemplateGallery() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<string>("All");

  const filtered = useMemo(() => {
    return templates.filter((item) => {
      const matchesSearch =
        search === "" ||
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.description.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = category === "All" || item.category === category;
      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative max-w-sm flex-1">
          <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search templates..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex flex-wrap gap-1">
          {templateCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={cn(
                "rounded-md px-3 py-1.5 text-sm transition-colors",
                category === cat
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground",
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((template) => (
          <Card
            key={template.id}
            className="overflow-hidden border-border/60 transition-colors hover:border-primary/30"
          >
            <div className="aspect-[16/10] bg-gradient-to-br from-muted/80 to-muted/20">
              <div className="flex h-full items-center justify-center p-6">
                <div className="w-full max-w-[200px] rounded-lg border border-border/40 bg-background/50 p-3">
                  <div className="h-2 w-12 rounded bg-muted" />
                  <div className="mt-2 space-y-1.5">
                    <div className="h-2 w-full rounded bg-muted/60" />
                    <div className="h-2 w-4/5 rounded bg-muted/40" />
                  </div>
                </div>
              </div>
            </div>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">{template.name}</CardTitle>
                {template.featured && <Badge>Featured</Badge>}
              </div>
              <CardDescription>{template.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <Badge variant="outline">{template.category}</Badge>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

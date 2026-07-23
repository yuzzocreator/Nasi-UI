export type Preset = {
  id: string;
  name: string;
  code: string;
};

export const presets: Preset[] = [
  {
    id: "button",
    name: "Button",
    code: `export default function Preview() {
  const { Button } = UI;

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button>Default</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive">Destructive</Button>
    </div>
  );
}`,
  },
  {
    id: "card",
    name: "Card",
    code: `export default function Preview() {
  const { Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } = UI;

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Project deployed</CardTitle>
        <CardDescription>Your latest build is live in production.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">
          Cards group related content with consistent spacing and hierarchy.
        </p>
      </CardContent>
      <CardFooter className="gap-2">
        <Button variant="outline">View logs</Button>
        <Button>Open dashboard</Button>
      </CardFooter>
    </Card>
  );
}`,
  },
  {
    id: "hero",
    name: "Hero",
    code: `export default function Preview() {
  const { Badge, Button } = UI;

  return (
    <section className="relative overflow-hidden rounded-2xl border border-border bg-card p-10 text-center">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,oklch(0.58_0.19_255/0.18),transparent_55%)]" />
      <div className="relative mx-auto max-w-2xl space-y-6">
        <Badge className="mx-auto">NasiUI Playground</Badge>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Build interfaces that feel world-class
        </h1>
        <p className="text-lg text-muted-foreground">
          Copy, paste, and customize beautiful React components with Tailwind CSS v4.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button size="lg">Get started</Button>
          <Button size="lg" variant="outline">Browse docs</Button>
        </div>
      </div>
    </section>
  );
}`,
  },
  {
    id: "pricing",
    name: "Pricing",
    code: `export default function Preview() {
  const { Badge, Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } = UI;

  const tiers = [
    { name: "Starter", price: "$0", description: "For side projects", featured: false },
    { name: "Pro", price: "$29", description: "For growing teams", featured: true },
    { name: "Enterprise", price: "Custom", description: "For large orgs", featured: false },
  ];

  return (
    <div className="grid w-full gap-4 md:grid-cols-3">
      {tiers.map((tier) => (
        <Card key={tier.name} className={tier.featured ? "border-primary shadow-lg shadow-primary/10" : ""}>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>{tier.name}</CardTitle>
              {tier.featured ? <Badge>Popular</Badge> : null}
            </div>
            <CardDescription>{tier.description}</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{tier.price}<span className="text-sm font-normal text-muted-foreground">/mo</span></p>
          </CardContent>
          <CardFooter>
            <Button className="w-full" variant={tier.featured ? "default" : "outline"}>
              Choose {tier.name}
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}`,
  },
  {
    id: "login",
    name: "Login form",
    code: `export default function Preview() {
  const { Button, Card, CardContent, CardDescription, CardHeader, CardTitle, Input, Label } = UI;

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Welcome back</CardTitle>
        <CardDescription>Sign in to your NasiUI account</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" placeholder="you@example.com" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" placeholder="••••••••" />
        </div>
        <Button className="w-full">Sign in</Button>
        <p className="text-center text-sm text-muted-foreground">
          No account? <button className="text-primary underline-offset-4 hover:underline">Create one</button>
        </p>
      </CardContent>
    </Card>
  );
}`,
  },
];

export function getPreset(id: string) {
  return presets.find((preset) => preset.id === id) ?? presets[0]!;
}

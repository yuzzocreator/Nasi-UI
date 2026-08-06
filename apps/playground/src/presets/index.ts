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
  {
    id: "dashboard",
    name: "Dashboard",
    code: `export default function Preview() {
  const { Badge, Button, Card, CardContent, CardDescription, CardHeader, CardTitle } = UI;

  const stats = [
    { label: "Revenue", value: "$12,450", change: "+12%" },
    { label: "Users", value: "1,204", change: "+8%" },
    { label: "Conversion", value: "3.2%", change: "+0.4%" },
  ];

  return (
    <div className="w-full space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Overview</h2>
          <p className="text-sm text-muted-foreground">Your key metrics at a glance</p>
        </div>
        <Button>Export</Button>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="pb-2">
              <CardDescription>{stat.label}</CardDescription>
              <CardTitle className="text-2xl">{stat.value}</CardTitle>
            </CardHeader>
            <CardContent>
              <Badge variant="secondary">{stat.change}</Badge>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}`,
  },
  {
    id: "signup",
    name: "Signup form",
    code: `export default function Preview() {
  const { Button, Card, CardContent, CardDescription, CardHeader, CardTitle, Input, Label } = UI;

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Create account</CardTitle>
        <CardDescription>Start building with NasiUI today</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="name">Full name</Label>
          <Input id="name" placeholder="Jane Doe" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="signup-email">Email</Label>
          <Input id="signup-email" type="email" placeholder="you@example.com" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="signup-password">Password</Label>
          <Input id="signup-password" type="password" />
        </div>
        <Button className="w-full">Create account</Button>
      </CardContent>
    </Card>
  );
}`,
  },
  {
    id: "data-table",
    name: "Data table",
    code: `export default function Preview() {
  const { Badge } = UI;

  const rows = [
    { id: "1", name: "Acme Corp", status: "Active", revenue: "$4,200" },
    { id: "2", name: "Globex", status: "Trial", revenue: "$1,100" },
    { id: "3", name: "Initech", status: "Active", revenue: "$8,900" },
  ];

  return (
    <div className="w-full overflow-hidden rounded-lg border">
      <table className="w-full text-sm">
        <thead className="border-b bg-muted/40">
          <tr>
            <th className="px-4 py-3 text-left font-medium">Customer</th>
            <th className="px-4 py-3 text-left font-medium">Status</th>
            <th className="px-4 py-3 text-left font-medium">Revenue</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className="border-b last:border-0">
              <td className="px-4 py-3">{row.name}</td>
              <td className="px-4 py-3">
                <Badge variant={row.status === "Active" ? "default" : "secondary"}>{row.status}</Badge>
              </td>
              <td className="px-4 py-3">{row.revenue}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}`,
  },
  {
    id: "carousel",
    name: "Carousel",
    code: `export default function Preview() {
  const { Button, Card, CardContent } = UI;
  const [index, setIndex] = React.useState(0);

  const slides = [
    { title: "Build faster", body: "Copy-paste components into your app." },
    { title: "Stay consistent", body: "Shared tokens and patterns across teams." },
    { title: "Ship with confidence", body: "Accessible, responsive defaults out of the box." },
  ];

  const goTo = (next) => {
    setIndex((next + slides.length) % slides.length);
  };

  return (
    <div className="relative w-full max-w-lg overflow-hidden rounded-xl border">
      <div
        className="flex transition-transform duration-500 ease-out"
        style={{ transform: \`translateX(-\${index * 100}%)\` }}
      >
        {slides.map((slide) => (
          <Card key={slide.title} className="w-full shrink-0 border-0 shadow-none">
            <CardContent className="flex h-48 flex-col items-center justify-center gap-2 p-6 text-center">
              <h3 className="text-lg font-semibold">{slide.title}</h3>
              <p className="text-sm text-muted-foreground">{slide.body}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="absolute inset-x-0 bottom-3 flex justify-center gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={\`Go to slide \${i + 1}\`}
            onClick={() => setIndex(i)}
            className={\`h-2 w-2 rounded-full \${i === index ? "bg-primary" : "bg-primary/30"}\`}
          />
        ))}
      </div>
      <Button
        variant="outline"
        size="sm"
        className="absolute top-1/2 left-3 -translate-y-1/2"
        onClick={() => goTo(index - 1)}
      >
        Prev
      </Button>
      <Button
        variant="outline"
        size="sm"
        className="absolute top-1/2 right-3 -translate-y-1/2"
        onClick={() => goTo(index + 1)}
      >
        Next
      </Button>
    </div>
  );
}`,
  },
  {
    id: "split-pane",
    name: "Split pane",
    code: `export default function Preview() {
  const [split, setSplit] = React.useState(50);
  const dragging = React.useRef(false);

  const onPointerMove = (event) => {
    if (!dragging.current) return;
    const rect = event.currentTarget.parentElement.getBoundingClientRect();
    const percent = ((event.clientX - rect.left) / rect.width) * 100;
    setSplit(Math.max(20, Math.min(80, percent)));
  };

  return (
    <div className="h-56 w-full max-w-2xl overflow-hidden rounded-xl border">
      <div className="flex h-full w-full" onPointerMove={onPointerMove}>
        <div style={{ flexBasis: \`\${split}%\` }} className="flex items-center justify-center bg-muted/40 p-4 text-sm">
          Left panel
        </div>
        <div
          role="separator"
          className="relative z-10 flex w-px shrink-0 cursor-col-resize items-center bg-border"
          onPointerDown={(event) => {
            dragging.current = true;
            event.currentTarget.setPointerCapture(event.pointerId);
          }}
          onPointerUp={(event) => {
            dragging.current = false;
            event.currentTarget.releasePointerCapture(event.pointerId);
          }}
        >
          <div className="h-8 w-1 rounded-sm border bg-border" />
        </div>
        <div style={{ flexBasis: \`\${100 - split}%\` }} className="flex items-center justify-center p-4 text-sm">
          Right panel
        </div>
      </div>
    </div>
  );
}`,
  },
  {
    id: "admin-shell",
    name: "Admin shell",
    code: `export default function Preview() {
  const { Button, Card, CardContent, CardHeader, CardTitle, Input } = UI;

  const nav = ["Overview", "Analytics", "Settings"];
  const stats = [
    { label: "Revenue", value: "$12,450" },
    { label: "Users", value: "1,204" },
    { label: "Conversion", value: "3.2%" },
  ];

  return (
    <div className="flex h-[420px] w-full overflow-hidden rounded-xl border">
      <aside className="hidden w-44 shrink-0 flex-col border-r bg-muted/20 p-3 md:flex">
        <p className="mb-3 px-2 text-sm font-semibold">Acme SaaS</p>
        <nav className="flex flex-col gap-1">
          {nav.map((item, i) => (
            <Button key={item} variant={i === 0 ? "secondary" : "ghost"} size="sm" className="justify-start">
              {item}
            </Button>
          ))}
        </nav>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-12 items-center gap-3 border-b px-4">
          <span className="text-sm font-medium">Dashboard</span>
          <Input placeholder="Search…" className="ml-auto hidden max-w-[180px] md:block" />
          <Button variant="outline" size="sm">Export</Button>
        </header>
        <main className="flex-1 overflow-auto p-4">
          <div className="grid gap-3 sm:grid-cols-3">
            {stats.map((stat) => (
              <Card key={stat.label}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">{stat.label}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-xl font-bold">{stat.value}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}`,
  },
  {
    id: "metric-cards",
    name: "Metric cards",
    code: `export default function Preview() {
  const { Card, CardContent, CardHeader, CardTitle } = UI;

  const stats = [
    { label: "Revenue", value: "$12,450", change: "+8.2%", trend: "up" },
    { label: "Users", value: "1,204", change: "+12%", trend: "up" },
    { label: "Churn", value: "2.1%", change: "-0.4%", trend: "down" },
  ];

  return (
    <div className="grid w-full max-w-2xl gap-3 sm:grid-cols-3">
      {stats.map((stat) => (
        <Card key={stat.label}>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{stat.label}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xl font-bold">{stat.value}</p>
            <p className={\`mt-1 text-xs \${stat.trend === "up" ? "text-emerald-600" : "text-destructive"}\`}>
              {stat.change}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}`,
  },
  {
    id: "form-inputs",
    name: "Form inputs",
    code: `export default function Preview() {
  const { Input, Button, Badge } = UI;
  const [tags, setTags] = React.useState(["design", "react"]);
  const [rating, setRating] = React.useState(4);
  const [qty, setQty] = React.useState(2);

  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <div className="flex items-center gap-2">
        <Button variant="outline" size="icon" onClick={() => setQty(Math.max(1, qty - 1))}>-</Button>
        <Input type="number" value={qty} onChange={(e) => setQty(Number(e.target.value))} className="w-20 text-center" />
        <Button variant="outline" size="icon" onClick={() => setQty(qty + 1)}>+</Button>
      </div>
      <div className="flex flex-wrap gap-1.5 rounded-lg border p-2">
        {tags.map((tag) => (
          <Badge key={tag} variant="secondary">{tag}</Badge>
        ))}
        <Input placeholder="Add tag…" className="h-7 min-w-[100px] flex-1 border-0 shadow-none" />
      </div>
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => setRating(n)}
            className={\`text-lg \${n <= rating ? "text-amber-400" : "text-muted-foreground/40"}\`}
          >
            ★
          </button>
        ))}
      </div>
    </div>
  );
}`,
  },
];

export function getPreset(id: string) {
  return presets.find((preset) => preset.id === id) ?? presets[0]!;
}

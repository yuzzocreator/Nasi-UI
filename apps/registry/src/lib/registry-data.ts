import type { RegistryIndex, RegistryItem } from './types'

const buttonContent = `import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-lg text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:bg-primary/90',
        outline: 'border border-input bg-background hover:bg-accent',
        ghost: 'hover:bg-accent hover:text-accent-foreground',
      },
      size: {
        default: 'h-10 px-4 py-2',
        sm: 'h-9 px-3',
        lg: 'h-11 px-8',
      },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  },
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

export function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : 'button'
  return <Comp className={cn(buttonVariants({ variant, size, className }))} {...props} />
}
`

const cardContent = `import * as React from 'react'
import { cn } from '@/lib/utils'

export function Card({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('rounded-xl border bg-card text-card-foreground shadow', className)} {...props} />
}

export function CardHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('flex flex-col space-y-1.5 p-6', className)} {...props} />
}

export function CardTitle({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return <h3 className={cn('text-2xl font-semibold leading-none tracking-tight', className)} {...props} />
}

export function CardDescription({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn('text-sm text-muted-foreground', className)} {...props} />
}

export function CardContent({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('p-6 pt-0', className)} {...props} />
}
`

const dialogContent = `'use client'

import * as React from 'react'
import * as DialogPrimitive from '@radix-ui/react-dialog'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'

export const Dialog = DialogPrimitive.Root
export const DialogTrigger = DialogPrimitive.Trigger
export const DialogPortal = DialogPrimitive.Portal
export const DialogClose = DialogPrimitive.Close

export function DialogOverlay({ className, ...props }: React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>) {
  return (
    <DialogPrimitive.Overlay
      className={cn('fixed inset-0 z-50 bg-black/80', className)}
      {...props}
    />
  )
}

export function DialogContent({ className, children, ...props }: React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>) {
  return (
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Content
        className={cn('fixed left-1/2 top-1/2 z-50 w-full max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-xl border bg-background p-6 shadow-lg', className)}
        {...props}
      >
        {children}
        <DialogPrimitive.Close className="absolute right-4 top-4 rounded-sm opacity-70">
          <X className="size-4" />
        </DialogPrimitive.Close>
      </DialogPrimitive.Content>
    </DialogPortal>
  )
}
`

const inputContent = `import * as React from 'react'
import { cn } from '@/lib/utils'

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(({ className, type, ...props }, ref) => {
  return (
    <input
      type={type}
      className={cn(
        'flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        className,
      )}
      ref={ref}
      {...props}
    />
  )
})
Input.displayName = 'Input'
`

const heroContent = `import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24 text-center">
      <p className="text-sm font-medium uppercase tracking-widest text-primary">NasiUI</p>
      <h1 className="mt-4 text-5xl font-bold tracking-tight">Build faster with beautiful components</h1>
      <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
        Copy-paste React components styled with Tailwind. Accessible, themeable, and production-ready.
      </p>
      <div className="mt-8 flex justify-center gap-4">
        <Button size="lg">Get started <ArrowRight className="ml-2 size-4" /></Button>
        <Button variant="outline" size="lg">Browse components</Button>
      </div>
    </section>
  )
}
`

const dashboardContent = `import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const stats = [
  { label: 'Revenue', value: '$12,450' },
  { label: 'Customers', value: '1,204' },
  { label: 'Conversion', value: '3.2%' },
]

export function DashboardOverview() {
  return (
    <div className="space-y-8 p-8">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back. Here is your overview.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.label}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
`

export const REGISTRY_ITEMS: Record<string, RegistryItem> = {
  button: {
    name: 'button',
    type: 'registry:ui',
    description: 'Displays a button or a component that looks like a button.',
    dependencies: ['@radix-ui/react-slot', 'class-variance-authority'],
    registryDependencies: ['utils'],
    files: [
      { path: 'components/ui/button.tsx', content: buttonContent, type: 'registry:ui' },
    ],
  },
  card: {
    name: 'card',
    type: 'registry:ui',
    description: 'Displays a card with header, content, and footer.',
    registryDependencies: ['utils'],
    files: [
      { path: 'components/ui/card.tsx', content: cardContent, type: 'registry:ui' },
    ],
  },
  dialog: {
    name: 'dialog',
    type: 'registry:ui',
    description: 'A modal dialog built on Radix UI.',
    dependencies: ['@radix-ui/react-dialog', 'lucide-react'],
    registryDependencies: ['utils'],
    files: [
      { path: 'components/ui/dialog.tsx', content: dialogContent, type: 'registry:ui' },
    ],
  },
  input: {
    name: 'input',
    type: 'registry:ui',
    description: 'Displays a form input field.',
    registryDependencies: ['utils'],
    files: [
      { path: 'components/ui/input.tsx', content: inputContent, type: 'registry:ui' },
    ],
  },
  hero: {
    name: 'hero',
    type: 'registry:block',
    description: 'Marketing hero section with headline and CTAs.',
    dependencies: ['lucide-react'],
    registryDependencies: ['button', 'utils'],
    files: [
      { path: 'components/blocks/hero.tsx', content: heroContent, type: 'registry:block' },
    ],
  },
  dashboard: {
    name: 'dashboard',
    type: 'registry:block',
    description: 'Dashboard overview block with stat cards.',
    registryDependencies: ['card', 'utils'],
    files: [
      { path: 'components/blocks/dashboard-overview.tsx', content: dashboardContent, type: 'registry:block' },
    ],
  },
}

export function getRegistryItem(name: string): RegistryItem | undefined {
  return REGISTRY_ITEMS[name]
}

export function getRegistryIndex(baseUrl = 'https://registry.nasiui.dev'): RegistryIndex {
  return {
    name: 'nasiui',
    homepage: 'https://nasiui.dev',
    items: Object.values(REGISTRY_ITEMS).map((item) => ({
      name: item.name,
      type: item.type,
      description: item.description,
    })),
  }
}

export function getRegistryItemNames(): string[] {
  return Object.keys(REGISTRY_ITEMS)
}

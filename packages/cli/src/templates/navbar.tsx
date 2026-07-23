import * as React from 'react'
import { Menu } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

export interface NavbarProps extends React.HTMLAttributes<HTMLElement> {
  brand?: string
  links?: Array<{ label: string; href: string }>
}

function Navbar({
  className,
  brand = 'NasiUI',
  links = [
    { label: 'Features', href: '#features' },
    { label: 'Docs', href: '#docs' },
    { label: 'Pricing', href: '#pricing' },
  ],
  ...props
}: NavbarProps) {
  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60',
        className,
      )}
      {...props}
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <a href="/" className="text-lg font-bold tracking-tight">
          {brand}
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button variant="ghost" className="md:hidden" size="icon" aria-label="Open menu">
            <Menu className="h-5 w-5" />
          </Button>
          <Button variant="outline" className="hidden sm:inline-flex">
            Sign in
          </Button>
          <Button>Get started</Button>
        </div>
      </div>
    </header>
  )
}

export { Navbar }

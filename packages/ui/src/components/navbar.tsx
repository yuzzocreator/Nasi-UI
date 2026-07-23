'use client'

import * as React from 'react'
import { Menu } from 'lucide-react'
import { cn } from '../lib/cn'
import { Button } from './button'

export interface NavbarLink {
  label: string
  href: string
  active?: boolean
}

export interface NavbarProps extends React.HTMLAttributes<HTMLElement> {
  logo?: React.ReactNode
  links?: NavbarLink[]
  actions?: React.ReactNode
  sticky?: boolean
}

function Navbar({ className, logo, links = [], actions, sticky = true, ...props }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = React.useState(false)

  return (
    <header
      className={cn(
        'z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60',
        sticky && 'sticky top-0',
        className,
      )}
      {...props}
    >
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4">
        <div className="flex items-center gap-6">
          {logo}
          <nav className="hidden items-center gap-4 md:flex" aria-label="Main">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={cn(
                  'text-sm transition-colors hover:text-foreground',
                  link.active ? 'font-medium text-foreground' : 'text-muted-foreground',
                )}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="hidden items-center gap-2 md:flex">{actions}</div>
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          <Menu className="h-5 w-5" />
        </Button>
      </div>
      {mobileOpen ? (
        <nav className="border-t px-4 py-3 md:hidden" aria-label="Mobile">
          <div className="flex flex-col gap-2">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={cn(
                  'rounded-lg px-3 py-2 text-sm',
                  link.active ? 'bg-accent font-medium' : 'text-muted-foreground',
                )}
              >
                {link.label}
              </a>
            ))}
            {actions ? <div className="pt-2">{actions}</div> : null}
          </div>
        </nav>
      ) : null}
    </header>
  )
}

export { Navbar }

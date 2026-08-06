'use client'

import * as React from 'react'
import { Bell, Home, Search, Settings, Users } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'

export interface AdminNavItem {
  label: string
  href: string
  active?: boolean
  icon?: React.ReactNode
}

export interface AdminShellProps extends React.HTMLAttributes<HTMLDivElement> {
  brand?: React.ReactNode
  title?: string
  nav?: AdminNavItem[]
  breadcrumbs?: Array<{ label: string; href?: string }>
  user?: React.ReactNode
  showSearch?: boolean
  showNotifications?: boolean
  sidebarFooter?: React.ReactNode
}

const defaultNav: AdminNavItem[] = [
  { label: 'Overview', href: '#', active: true, icon: <Home className="h-4 w-4" /> },
  { label: 'Team', href: '#team', icon: <Users className="h-4 w-4" /> },
  { label: 'Settings', href: '#settings', icon: <Settings className="h-4 w-4" /> },
]

function AdminShell({
  className,
  brand,
  title = 'Dashboard',
  nav = defaultNav,
  breadcrumbs = [],
  user,
  showSearch = true,
  showNotifications = true,
  sidebarFooter,
  children,
  ...props
}: AdminShellProps) {
  const [sidebarOpen, setSidebarOpen] = React.useState(true)

  return (
    <div className={cn('bg-background flex min-h-svh w-full', className)} {...props}>
      <aside
        className={cn(
          'bg-background flex shrink-0 flex-col border-r transition-[width] duration-200',
          sidebarOpen ? 'w-64' : 'w-0 overflow-hidden border-r-0',
        )}
      >
        <div className="flex h-14 items-center px-4 font-semibold">{brand ?? 'NasiUI'}</div>
        <Separator />
        <nav className="flex flex-1 flex-col gap-1 p-2">
          {nav.map((item) => (
            <Button
              key={item.href}
              variant={item.active ? 'secondary' : 'ghost'}
              className="justify-start gap-2"
              asChild
            >
              <a href={item.href}>
                {item.icon}
                <span>{item.label}</span>
              </a>
            </Button>
          ))}
        </nav>
        {sidebarFooter ? <div className="border-t p-4">{sidebarFooter}</div> : null}
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="bg-background/95 sticky top-0 z-30 flex h-14 items-center gap-4 border-b px-4 backdrop-blur">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSidebarOpen((open) => !open)}
            aria-label="Toggle sidebar"
          >
            Menu
          </Button>
          <div className="flex flex-1 items-center gap-2">
            {breadcrumbs.length > 0 ? (
              <nav
                aria-label="Breadcrumb"
                className="text-muted-foreground flex items-center gap-1 text-sm"
              >
                {breadcrumbs.map((crumb, index) => (
                  <React.Fragment key={`${crumb.label}-${index}`}>
                    {index > 0 ? <span>/</span> : null}
                    {index === breadcrumbs.length - 1 ? (
                      <span className="text-foreground font-medium">{crumb.label}</span>
                    ) : (
                      <a href={crumb.href ?? '#'} className="hover:text-foreground">
                        {crumb.label}
                      </a>
                    )}
                  </React.Fragment>
                ))}
              </nav>
            ) : (
              <h1 className="text-sm font-semibold">{title}</h1>
            )}
          </div>
          {showSearch && (
            <div className="relative hidden max-w-xs flex-1 md:block">
              <Search className="text-muted-foreground absolute top-1/2 left-2.5 h-4 w-4 -translate-y-1/2" />
              <Input placeholder="Search…" className="pl-8" />
            </div>
          )}
          {showNotifications && (
            <Button variant="ghost" size="icon" aria-label="Notifications">
              <Bell className="h-4 w-4" />
            </Button>
          )}
          {user}
        </header>
        <main className="flex-1 p-4 md:p-6">{children}</main>
      </div>
    </div>
  )
}

export { AdminShell }

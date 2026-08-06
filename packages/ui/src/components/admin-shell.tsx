'use client'

import * as React from 'react'
import { Bell, Search } from 'lucide-react'
import { cn } from '../lib/cn'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from './breadcrumb'
import { Button } from './button'
import { Input } from './input'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarInset,
  SidebarNav,
  SidebarNavItem,
  SidebarProvider,
  SidebarTrigger,
} from './sidebar'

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

export function AdminShell({
  className,
  brand,
  title = 'Dashboard',
  nav = [],
  breadcrumbs = [],
  user,
  showSearch = true,
  showNotifications = true,
  sidebarFooter,
  children,
  ...props
}: AdminShellProps) {
  return (
    <SidebarProvider>
      <div className={cn('min-h-svh w-full', className)} {...props}>
        <Sidebar>
          <SidebarHeader>
            <div className="flex items-center gap-2 font-semibold">{brand ?? 'NasiUI'}</div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarNav>
              {nav.map((item) => (
                <SidebarNavItem key={item.href} href={item.href} active={item.active}>
                  {item.icon}
                  <span>{item.label}</span>
                </SidebarNavItem>
              ))}
            </SidebarNav>
          </SidebarContent>
          {sidebarFooter && <SidebarFooter>{sidebarFooter}</SidebarFooter>}
        </Sidebar>

        <SidebarInset>
          <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <SidebarTrigger />
            <div className="flex flex-1 items-center gap-4">
              {breadcrumbs.length > 0 ? (
                <Breadcrumb>
                  <BreadcrumbList>
                    {breadcrumbs.map((crumb, index) => (
                      <React.Fragment key={`${crumb.label}-${index}`}>
                        <BreadcrumbItem>
                          {index === breadcrumbs.length - 1 ? (
                            <BreadcrumbPage>{crumb.label}</BreadcrumbPage>
                          ) : (
                            <BreadcrumbLink href={crumb.href ?? '#'}>{crumb.label}</BreadcrumbLink>
                          )}
                        </BreadcrumbItem>
                        {index < breadcrumbs.length - 1 && <BreadcrumbSeparator />}
                      </React.Fragment>
                    ))}
                  </BreadcrumbList>
                </Breadcrumb>
              ) : (
                <h1 className="text-sm font-semibold">{title}</h1>
              )}
            </div>
            {showSearch && (
              <div className="relative hidden max-w-xs flex-1 md:block">
                <Search className="absolute top-1/2 left-2.5 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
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
          <div className="flex-1 p-4 md:p-6">{children}</div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}

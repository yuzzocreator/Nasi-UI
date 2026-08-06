'use client'

import * as React from 'react'
import { PanelLeft } from 'lucide-react'
import { useControllableState, useMediaQuery } from '@nasiui/hooks'
import { cn } from '../lib/cn'
import { Button } from './button'

interface SidebarContextValue {
  open: boolean
  setOpen: (open: boolean) => void
  collapsed: boolean
  setCollapsed: (collapsed: boolean) => void
  isMobile: boolean
}

const SidebarContext = React.createContext<SidebarContextValue | null>(null)

export function useSidebar() {
  const ctx = React.useContext(SidebarContext)
  if (!ctx) throw new Error('useSidebar must be used within SidebarProvider')
  return ctx
}

export function SidebarProvider({
  children,
  defaultOpen = true,
  open: openProp,
  onOpenChange,
}: {
  children: React.ReactNode
  defaultOpen?: boolean
  open?: boolean
  onOpenChange?: (open: boolean) => void
}) {
  const isMobile = useMediaQuery('(max-width: 768px)')
  const [open, setOpen] = useControllableState({
    value: openProp,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  })
  const [collapsed, setCollapsed] = React.useState(false)

  return (
    <SidebarContext.Provider value={{ open, setOpen, collapsed, setCollapsed, isMobile }}>
      <div className="flex min-h-svh w-full">{children}</div>
    </SidebarContext.Provider>
  )
}

const Sidebar = React.forwardRef<HTMLElement, React.ComponentProps<'aside'>>(
  ({ className, ...props }, ref) => {
    const { open, collapsed, isMobile } = useSidebar()
    if (isMobile && !open) return null
    return (
      <aside
        ref={ref}
        data-collapsed={collapsed}
        className={cn(
          'bg-card flex h-svh shrink-0 flex-col border-r transition-[width] duration-200',
          collapsed ? 'w-16' : 'w-64',
          isMobile && 'fixed inset-y-0 left-0 z-40 w-64 shadow-lg',
          className,
        )}
        {...props}
      />
    )
  },
)
Sidebar.displayName = 'Sidebar'

const SidebarHeader = ({ className, ...props }: React.ComponentProps<'div'>) => (
  <div className={cn('flex h-14 items-center border-b px-4', className)} {...props} />
)

const SidebarContent = ({ className, ...props }: React.ComponentProps<'div'>) => (
  <div className={cn('flex-1 overflow-y-auto p-2', className)} {...props} />
)

const SidebarFooter = ({ className, ...props }: React.ComponentProps<'div'>) => (
  <div className={cn('border-t p-2', className)} {...props} />
)

const SidebarTrigger = ({ className, ...props }: React.ComponentProps<typeof Button>) => {
  const { setOpen, open, setCollapsed, collapsed } = useSidebar()
  return (
    <Button
      variant="ghost"
      size="icon"
      className={className}
      onClick={() => (open ? setCollapsed(!collapsed) : setOpen(true))}
      aria-label="Toggle sidebar"
      {...props}
    >
      <PanelLeft className="h-4 w-4" />
    </Button>
  )
}

const SidebarNav = ({ className, ...props }: React.ComponentProps<'nav'>) => (
  <nav className={cn('flex flex-col gap-1', className)} {...props} />
)

const SidebarNavItem = React.forwardRef<
  HTMLAnchorElement,
  React.ComponentProps<'a'> & { active?: boolean }
>(({ className, active, ...props }, ref) => (
  <a
    ref={ref}
    className={cn(
      'hover:bg-accent hover:text-accent-foreground flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors',
      active && 'bg-accent text-accent-foreground font-medium',
      className,
    )}
    {...props}
  />
))
SidebarNavItem.displayName = 'SidebarNavItem'

const SidebarInset = ({ className, ...props }: React.ComponentProps<'main'>) => (
  <main className={cn('flex min-h-svh flex-1 flex-col', className)} {...props} />
)

export {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarTrigger,
  SidebarNav,
  SidebarNavItem,
  SidebarInset,
}

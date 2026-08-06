import * as React from 'react'
import { Home, Settings, Users } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'

const defaultItems = [
  { label: 'Overview', href: '#', icon: Home },
  { label: 'Team', href: '#team', icon: Users },
  { label: 'Settings', href: '#settings', icon: Settings },
]

export interface SidebarProps extends React.HTMLAttributes<HTMLElement> {
  title?: string
  items?: Array<{ label: string; href: string; icon?: React.ComponentType<{ className?: string }> }>
}

function Sidebar({
  className,
  title = 'Navigation',
  items = defaultItems,
  ...props
}: SidebarProps) {
  return (
    <aside
      className={cn('bg-background flex h-full w-64 flex-col border-r p-4', className)}
      {...props}
    >
      <div className="mb-4 px-2">
        <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
      </div>
      <Separator className="mb-4" />
      <nav className="flex flex-1 flex-col gap-1">
        {items.map((item) => {
          const Icon = item.icon
          return (
            <Button key={item.label} variant="ghost" className="justify-start gap-2" asChild>
              <a href={item.href}>
                {Icon ? <Icon className="h-4 w-4" /> : null}
                {item.label}
              </a>
            </Button>
          )
        })}
      </nav>
    </aside>
  )
}

export { Sidebar }

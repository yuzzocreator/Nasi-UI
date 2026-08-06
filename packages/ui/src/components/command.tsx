'use client'

import * as React from 'react'
import { Search } from 'lucide-react'
import { cn } from '../lib/cn'

export interface CommandItem {
  id: string
  label: string
  keywords?: string[]
  group?: string
  onSelect?: () => void
}

export interface CommandProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onSelect'> {
  items: CommandItem[]
  placeholder?: string
  emptyMessage?: string
  onSelect?: (item: CommandItem) => void
}

const Command = React.forwardRef<HTMLDivElement, CommandProps>(
  (
    {
      className,
      items,
      placeholder = 'Search…',
      emptyMessage = 'No results found.',
      onSelect,
      ...props
    },
    ref,
  ) => {
    const [query, setQuery] = React.useState('')
    const [activeIndex, setActiveIndex] = React.useState(0)

    const filtered = React.useMemo(() => {
      const q = query.trim().toLowerCase()
      if (!q) return items
      return items.filter((item) => {
        const haystack = [item.label, ...(item.keywords ?? [])].join(' ').toLowerCase()
        return haystack.includes(q)
      })
    }, [items, query])

    const groups = React.useMemo(() => {
      const map = new Map<string, CommandItem[]>()
      for (const item of filtered) {
        const key = item.group ?? 'General'
        const list = map.get(key) ?? []
        list.push(item)
        map.set(key, list)
      }
      return [...map.entries()]
    }, [filtered])

    const flat = React.useMemo(() => groups.flatMap(([, list]) => list), [groups])

    React.useEffect(() => {
      setActiveIndex(0)
    }, [query])

    const handleKeyDown = (event: React.KeyboardEvent) => {
      if (event.key === 'ArrowDown') {
        event.preventDefault()
        setActiveIndex((i) => Math.min(i + 1, flat.length - 1))
      } else if (event.key === 'ArrowUp') {
        event.preventDefault()
        setActiveIndex((i) => Math.max(i - 1, 0))
      } else if (event.key === 'Enter' && flat[activeIndex]) {
        event.preventDefault()
        const item = flat[activeIndex]
        item.onSelect?.()
        onSelect?.(item)
      }
    }

    return (
      <div
        ref={ref}
        className={cn(
          'bg-popover text-popover-foreground flex h-full w-full flex-col overflow-hidden rounded-lg border',
          className,
        )}
        {...props}
      >
        <div className="flex items-center border-b px-3">
          <Search className="mr-2 h-4 w-4 shrink-0 opacity-50" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            className="placeholder:text-muted-foreground flex h-11 w-full rounded-md bg-transparent py-3 text-sm outline-none"
          />
        </div>
        <div className="max-h-[300px] overflow-y-auto p-1">
          {flat.length === 0 ? (
            <p className="text-muted-foreground py-6 text-center text-sm">{emptyMessage}</p>
          ) : (
            groups.map(([group, list]) => (
              <div key={group} className="overflow-hidden p-1">
                <p className="text-muted-foreground px-2 py-1.5 text-xs font-medium">{group}</p>
                {list.map((item) => {
                  const index = flat.indexOf(item)
                  const active = index === activeIndex
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={() => {
                        item.onSelect?.()
                        onSelect?.(item)
                      }}
                      className={cn(
                        'relative flex w-full cursor-default items-center rounded-sm px-2 py-1.5 text-sm outline-none select-none',
                        active && 'bg-accent text-accent-foreground',
                      )}
                    >
                      {item.label}
                    </button>
                  )
                })}
              </div>
            ))
          )}
        </div>
      </div>
    )
  },
)
Command.displayName = 'Command'

const CommandDialog = ({
  open,
  onOpenChange,
  children,
  ...props
}: CommandProps & { open?: boolean; onOpenChange?: (open: boolean) => void }) => {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[20vh]">
      <div
        className="fixed inset-0 bg-black/50"
        onClick={() => onOpenChange?.(false)}
        aria-hidden
      />
      <div className="relative z-50 w-full max-w-lg">
        <Command {...props}>{children}</Command>
      </div>
    </div>
  )
}

export { Command, CommandDialog }

'use client'

import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'
import { cn } from '@/lib/utils'

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  if (!mounted) {
    return <div className={cn('border-border h-9 w-20 rounded-lg border', className)} />
  }

  const isDark = (theme === 'system' ? resolvedTheme : theme) === 'dark'

  return (
    <div className={cn('border-border inline-flex rounded-lg border p-1', className)}>
      <button
        type="button"
        onClick={() => setTheme('light')}
        className={cn(
          'inline-flex h-7 items-center gap-1.5 rounded-md px-2.5 text-xs transition-colors',
          !isDark ? 'bg-accent text-foreground' : 'text-muted-foreground hover:text-foreground',
        )}
      >
        <Sun className="h-3.5 w-3.5" />
        Light
      </button>
      <button
        type="button"
        onClick={() => setTheme('dark')}
        className={cn(
          'inline-flex h-7 items-center gap-1.5 rounded-md px-2.5 text-xs transition-colors',
          isDark ? 'bg-accent text-foreground' : 'text-muted-foreground hover:text-foreground',
        )}
      >
        <Moon className="h-3.5 w-3.5" />
        Dark
      </button>
    </div>
  )
}

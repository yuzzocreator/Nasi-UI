'use client'

import * as React from 'react'
import { Moon, Sun } from 'lucide-react'
import { useLocalStorage } from '@nasiui/hooks'
import { cn } from '../lib/cn'
import { Button } from './button'

export interface ThemeToggleProps {
  className?: string
  storageKey?: string
}

function ThemeToggle({ className, storageKey = 'nasiui-theme' }: ThemeToggleProps) {
  const [theme, setTheme, hydrated] = useLocalStorage<'light' | 'dark'>(
    storageKey,
    'light',
  )

  React.useEffect(() => {
    if (!hydrated) return
    const root = document.documentElement
    root.classList.toggle('dark', theme === 'dark')
    root.dataset.theme = theme
  }, [theme, hydrated])

  return (
    <Button
      variant="ghost"
      size="icon"
      className={cn(className)}
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
    >
      {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </Button>
  )
}

export { ThemeToggle }

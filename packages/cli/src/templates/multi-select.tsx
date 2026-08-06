'use client'

import * as React from 'react'
import { Check, ChevronsUpDown, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'

export interface MultiSelectOption {
  value: string
  label: string
}

export interface MultiSelectProps {
  options: MultiSelectOption[]
  value?: string[]
  onValueChange?: (value: string[]) => void
  placeholder?: string
  maxDisplay?: number
  className?: string
  disabled?: boolean
}

export function MultiSelect({
  options,
  value = [],
  onValueChange,
  placeholder = 'Select items…',
  maxDisplay = 2,
  className,
  disabled,
}: MultiSelectProps) {
  const [open, setOpen] = React.useState(false)

  const selected = options.filter((opt) => value.includes(opt.value))

  const toggle = (optionValue: string) => {
    const next = value.includes(optionValue)
      ? value.filter((v) => v !== optionValue)
      : [...value, optionValue]
    onValueChange?.(next)
  }

  const remove = (optionValue: string, event: React.MouseEvent) => {
    event.stopPropagation()
    onValueChange?.(value.filter((v) => v !== optionValue))
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          disabled={disabled}
          className={cn('h-auto min-h-10 w-full justify-between font-normal', className)}
        >
          <div className="flex flex-wrap items-center gap-1">
            {selected.length === 0 ? (
              <span className="text-muted-foreground">{placeholder}</span>
            ) : (
              <>
                {selected.slice(0, maxDisplay).map((opt) => (
                  <span
                    key={opt.value}
                    className="bg-secondary text-secondary-foreground inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-medium"
                  >
                    {opt.label}
                    <button
                      type="button"
                      className="hover:bg-muted rounded-full"
                      onClick={(e) => remove(opt.value, e)}
                      aria-label={`Remove ${opt.label}`}
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
                {selected.length > maxDisplay && (
                  <span className="bg-secondary text-secondary-foreground inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium">
                    +{selected.length - maxDisplay}
                  </span>
                )}
              </>
            )}
          </div>
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-1" align="start">
        <div className="max-h-60 overflow-auto">
          {options.map((opt) => {
            const isSelected = value.includes(opt.value)
            return (
              <button
                key={opt.value}
                type="button"
                className={cn(
                  'hover:bg-accent hover:text-accent-foreground relative flex w-full cursor-pointer items-center rounded-md px-2 py-1.5 text-sm outline-none select-none',
                  isSelected && 'bg-accent',
                )}
                onClick={() => toggle(opt.value)}
              >
                <Check className={cn('mr-2 h-4 w-4', isSelected ? 'opacity-100' : 'opacity-0')} />
                {opt.label}
              </button>
            )
          })}
        </div>
      </PopoverContent>
    </Popover>
  )
}

'use client'

import * as React from 'react'
import { Search, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Input, type InputProps } from '@/components/ui/input'

export interface SearchInputProps extends Omit<InputProps, 'type'> {
  onClear?: () => void
  showClear?: boolean
}

export const SearchInput = React.forwardRef<HTMLInputElement, SearchInputProps>(
  ({ className, value, onChange, onClear, showClear = true, ...props }, ref) => {
    const hasValue = value != null && String(value).length > 0

    return (
      <div className={cn('relative', className)}>
        <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          ref={ref}
          type="search"
          value={value}
          onChange={onChange}
          className="pl-9 pr-9"
          {...props}
        />
        {showClear && hasValue && (
          <button
            type="button"
            onClick={onClear}
            className="absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            aria-label="Clear search"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    )
  },
)
SearchInput.displayName = 'SearchInput'

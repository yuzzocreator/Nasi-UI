'use client'

import * as React from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Input, type InputProps } from '@/components/ui/input'

export interface PasswordInputProps extends Omit<InputProps, 'type'> {
  showStrength?: boolean
}

export const PasswordInput = React.forwardRef<HTMLInputElement, PasswordInputProps>(
  ({ className, showStrength, value, onChange, ...props }, ref) => {
    const [visible, setVisible] = React.useState(false)
    const strength = React.useMemo(() => {
      if (!showStrength) return null
      const text = String(value ?? '')
      if (text.length < 6) return { label: 'Weak', className: 'bg-destructive' }
      if (text.length < 10) return { label: 'Fair', className: 'bg-amber-500' }
      return { label: 'Strong', className: 'bg-emerald-500' }
    }, [showStrength, value])

    return (
      <div className="space-y-2">
        <div className={cn('relative', className)}>
          <Input
            ref={ref}
            type={visible ? 'text' : 'password'}
            value={value}
            onChange={onChange}
            className="pr-10"
            {...props}
          />
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="absolute top-0 right-0 h-full w-10 hover:bg-transparent"
            onClick={() => setVisible((v) => !v)}
            aria-label={visible ? 'Hide password' : 'Show password'}
          >
            {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </Button>
        </div>
        {strength && (
          <div className="flex items-center gap-2">
            <div className="bg-muted h-1.5 flex-1 overflow-hidden rounded-full">
              <div className={cn('h-full w-2/3 rounded-full', strength.className)} />
            </div>
            <span className="text-muted-foreground text-xs">{strength.label}</span>
          </div>
        )}
      </div>
    )
  },
)
PasswordInput.displayName = 'PasswordInput'

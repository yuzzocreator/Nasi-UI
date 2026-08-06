'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'
import { Input, type InputProps } from '@/components/ui/input'

export interface PhoneInputProps extends Omit<InputProps, 'type' | 'onChange' | 'value'> {
  value?: string
  onChange?: (value: string) => void
  countryCode?: string
}

export function PhoneInput({
  value = '',
  onChange,
  countryCode = '+1',
  className,
  ...props
}: PhoneInputProps) {
  return (
    <div className={cn('flex', className)}>
      <span className="inline-flex items-center rounded-l-md border border-r-0 bg-muted px-3 text-sm text-muted-foreground">
        {countryCode}
      </span>
      <Input
        type="tel"
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        className="rounded-l-none"
        {...props}
      />
    </div>
  )
}

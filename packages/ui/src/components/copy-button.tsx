'use client'

import * as React from 'react'
import { Check, Copy } from 'lucide-react'
import { useCopyToClipboard } from '@nasiui/hooks'
import { cn } from '../lib/cn'
import { Button, type ButtonProps } from './button'

export interface CopyButtonProps extends Omit<ButtonProps, 'onClick'> {
  value: string
  copiedLabel?: string
  label?: string
}

export function CopyButton({
  value,
  copiedLabel = 'Copied',
  label = 'Copy',
  className,
  variant = 'outline',
  size = 'sm',
  ...props
}: CopyButtonProps) {
  const { copied, copy } = useCopyToClipboard()

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      className={cn('gap-1.5', className)}
      onClick={() => copy(value)}
      {...props}
    >
      {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
      {copied ? copiedLabel : label}
    </Button>
  )
}

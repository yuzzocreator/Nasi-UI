'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export interface NewsletterProps extends React.HTMLAttributes<HTMLFormElement> {
  title?: string
  description?: string
  placeholder?: string
  buttonLabel?: string
  onSubscribe?: (email: string) => void | Promise<void>
}

export function Newsletter({
  title = 'Stay in the loop',
  description = 'Get product updates and tips in your inbox.',
  placeholder = 'you@company.com',
  buttonLabel = 'Subscribe',
  onSubscribe,
  className,
  ...props
}: NewsletterProps) {
  const [email, setEmail] = React.useState('')
  const [loading, setLoading] = React.useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    setLoading(true)
    try {
      await onSubscribe?.(email.trim())
      setEmail('')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn('rounded-xl border bg-card p-6 shadow-sm', className)}
      {...props}
    >
      <h3 className="text-lg font-semibold">{title}</h3>
      {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
      <div className="mt-4 flex flex-col gap-2 sm:flex-row">
        <Input
          type="email"
          placeholder={placeholder}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="flex-1"
        />
        <Button type="submit" disabled={loading}>
          {loading ? 'Subscribing…' : buttonLabel}
        </Button>
      </div>
    </form>
  )
}

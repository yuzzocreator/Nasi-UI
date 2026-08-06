'use client'

import * as React from 'react'
import { cn } from '../lib/cn'
import { Button } from './button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './card'
import { Input } from './input'
import { Label } from './label'

export interface SignupFormProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onSubmit'> {
  title?: string
  description?: string
  onSignup?: (values: { name: string; email: string; password: string }) => void
  onSignIn?: () => void
  loading?: boolean
}

export function SignupForm({
  className,
  title = 'Create an account',
  description = 'Enter your details to get started.',
  onSignup,
  onSignIn,
  loading,
  ...props
}: SignupFormProps) {
  const [name, setName] = React.useState('')
  const [email, setEmail] = React.useState('')
  const [password, setPassword] = React.useState('')

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    onSignup?.({ name, email, password })
  }

  return (
    <Card className={cn('w-full max-w-md', className)} {...props}>
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="signup-name">Full name</Label>
            <Input
              id="signup-name"
              autoComplete="name"
              placeholder="Jane Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="signup-email">Email</Label>
            <Input
              id="signup-email"
              type="email"
              autoComplete="email"
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="signup-password">Password</Label>
            <Input
              id="signup-password"
              type="password"
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={8}
            />
          </div>
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? 'Creating account…' : 'Create account'}
          </Button>
        </form>
      </CardContent>
      {onSignIn && (
        <CardFooter className="text-muted-foreground justify-center text-sm">
          Already have an account?{' '}
          <button type="button" className="text-primary ml-1 hover:underline" onClick={onSignIn}>
            Sign in
          </button>
        </CardFooter>
      )}
    </Card>
  )
}

'use client'

import * as React from 'react'
import { Github } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'

export interface LoginFormProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
  description?: string
  onSubmit?: (values: { email: string; password: string; remember: boolean }) => void
  onForgotPassword?: () => void
  onSignUp?: () => void
  onOAuth?: (provider: 'github' | 'google') => void
  loading?: boolean
  showOAuth?: boolean
}

export function LoginForm({
  className,
  title = 'Sign in',
  description = 'Enter your email and password to access your account.',
  onSubmit,
  onForgotPassword,
  onSignUp,
  onOAuth,
  loading,
  showOAuth = true,
  ...props
}: LoginFormProps) {
  const [email, setEmail] = React.useState('')
  const [password, setPassword] = React.useState('')
  const [remember, setRemember] = React.useState(false)

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    onSubmit?.({ email, password, remember })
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
            <Label htmlFor="login-email">Email</Label>
            <Input
              id="login-email"
              type="email"
              autoComplete="email"
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="login-password">Password</Label>
              {onForgotPassword && (
                <button
                  type="button"
                  className="text-primary text-sm hover:underline"
                  onClick={onForgotPassword}
                >
                  Forgot password?
                </button>
              )}
            </div>
            <Input
              id="login-password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <div className="flex items-center gap-2">
            <Checkbox
              id="login-remember"
              checked={remember}
              onCheckedChange={(checked) => setRemember(checked === true)}
            />
            <Label htmlFor="login-remember" className="font-normal">
              Remember me
            </Label>
          </div>
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? 'Signing in…' : 'Sign in'}
          </Button>
        </form>

        {showOAuth && onOAuth && (
          <>
            <div className="relative my-6">
              <Separator />
              <span className="bg-card text-muted-foreground absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-2 text-xs">
                or continue with
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Button type="button" variant="outline" onClick={() => onOAuth('github')}>
                <Github className="mr-2 h-4 w-4" />
                GitHub
              </Button>
              <Button type="button" variant="outline" onClick={() => onOAuth('google')}>
                Google
              </Button>
            </div>
          </>
        )}
      </CardContent>
      {onSignUp && (
        <CardFooter className="text-muted-foreground justify-center text-sm">
          Don&apos;t have an account?{' '}
          <button type="button" className="text-primary ml-1 hover:underline" onClick={onSignUp}>
            Sign up
          </button>
        </CardFooter>
      )}
    </Card>
  )
}

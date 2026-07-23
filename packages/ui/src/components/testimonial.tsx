import * as React from 'react'
import { Quote } from 'lucide-react'
import { cn } from '../lib/cn'
import { Avatar, AvatarFallback, AvatarImage } from './avatar'
import { Card, CardContent } from './card'

export interface TestimonialProps {
  quote: string
  author: string
  role?: string
  avatarSrc?: string
  avatarFallback?: string
  className?: string
}

function Testimonial({
  quote,
  author,
  role,
  avatarSrc,
  avatarFallback,
  className,
}: TestimonialProps) {
  return (
    <Card className={cn('h-full', className)}>
      <CardContent className="flex h-full flex-col justify-between p-6">
        <Quote className="mb-4 h-8 w-8 text-primary/40" aria-hidden />
        <blockquote className="flex-1 text-base leading-relaxed">&ldquo;{quote}&rdquo;</blockquote>
        <div className="mt-6 flex items-center gap-3">
          <Avatar>
            {avatarSrc ? <AvatarImage src={avatarSrc} alt={author} /> : null}
            <AvatarFallback>{avatarFallback ?? author.slice(0, 2).toUpperCase()}</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-semibold">{author}</p>
            {role ? <p className="text-xs text-muted-foreground">{role}</p> : null}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export { Testimonial }

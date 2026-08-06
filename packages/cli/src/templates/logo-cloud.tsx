import * as React from 'react'
import { cn } from '@/lib/utils'

export interface LogoCloudProps extends React.HTMLAttributes<HTMLDivElement> {
  logos: Array<{ name: string; src?: string; href?: string }>
  title?: string
}

export function LogoCloud({ logos, title, className, ...props }: LogoCloudProps) {
  return (
    <div className={cn('space-y-6', className)} {...props}>
      {title && (
        <p className="text-muted-foreground text-center text-sm font-medium tracking-wider uppercase">
          {title}
        </p>
      )}
      <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
        {logos.map((logo) => {
          const content = logo.src ? (
            <img
              src={logo.src}
              alt={logo.name}
              className="h-8 w-auto opacity-60 grayscale transition hover:opacity-100 hover:grayscale-0"
            />
          ) : (
            <span className="text-muted-foreground text-lg font-semibold">{logo.name}</span>
          )

          return logo.href ? (
            <a
              key={logo.name}
              href={logo.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex"
            >
              {content}
            </a>
          ) : (
            <div key={logo.name} className="inline-flex">
              {content}
            </div>
          )
        })}
      </div>
    </div>
  )
}

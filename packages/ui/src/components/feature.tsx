import * as React from 'react'
import { cn } from '../lib/cn'

export interface FeatureItem {
  icon?: React.ReactNode
  title: string
  description: string
}

export interface FeatureProps extends React.HTMLAttributes<HTMLElement> {
  heading?: string
  subheading?: string
  items: FeatureItem[]
  columns?: 2 | 3
}

function Feature({
  className,
  heading = 'Features',
  subheading,
  items,
  columns = 3,
  ...props
}: FeatureProps) {
  return (
    <section className={cn('py-12', className)} {...props}>
      <div className="mx-auto max-w-5xl space-y-10">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight">{heading}</h2>
          {subheading ? <p className="mt-2 text-muted-foreground">{subheading}</p> : null}
        </div>
        <div
          className={cn(
            'grid gap-6',
            columns === 2 && 'md:grid-cols-2',
            columns === 3 && 'md:grid-cols-3',
          )}
        >
          {items.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border bg-card p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              {item.icon ? (
                <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-2 text-primary">
                  {item.icon}
                </div>
              ) : null}
              <h3 className="font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export { Feature }

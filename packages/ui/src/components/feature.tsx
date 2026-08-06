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
          {subheading ? <p className="text-muted-foreground mt-2">{subheading}</p> : null}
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
              className="bg-card rounded-xl border p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              {item.icon ? (
                <div className="bg-primary/10 text-primary mb-4 inline-flex rounded-lg p-2">
                  {item.icon}
                </div>
              ) : null}
              <h3 className="font-semibold">{item.title}</h3>
              <p className="text-muted-foreground mt-2 text-sm">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export { Feature }

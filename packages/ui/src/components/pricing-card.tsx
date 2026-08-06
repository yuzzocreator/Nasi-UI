import * as React from 'react'
import { Check } from 'lucide-react'
import { cn } from '../lib/cn'
import { Badge } from './badge'
import { Button } from './button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './card'

export interface PricingFeature {
  label: string
  included?: boolean
}

export interface PricingCardProps {
  name: string
  price: string
  period?: string
  description?: string
  features: PricingFeature[]
  highlighted?: boolean
  badge?: string
  ctaLabel?: string
  onCtaClick?: () => void
  className?: string
}

function PricingCard({
  name,
  price,
  period = '/mo',
  description,
  features,
  highlighted,
  badge,
  ctaLabel = 'Get started',
  onCtaClick,
  className,
}: PricingCardProps) {
  return (
    <Card
      className={cn(
        'relative flex flex-col',
        highlighted && 'border-primary ring-primary/20 shadow-lg ring-1',
        className,
      )}
    >
      {badge ? <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">{badge}</Badge> : null}
      <CardHeader>
        <CardTitle>{name}</CardTitle>
        {description ? <CardDescription>{description}</CardDescription> : null}
        <div className="pt-2">
          <span className="text-4xl font-bold">{price}</span>
          <span className="text-muted-foreground">{period}</span>
        </div>
      </CardHeader>
      <CardContent className="flex-1">
        <ul className="space-y-2 text-sm">
          {features.map((feature) => (
            <li key={feature.label} className="flex items-center gap-2">
              <Check
                className={cn(
                  'h-4 w-4',
                  feature.included === false ? 'text-muted-foreground/40' : 'text-primary',
                )}
              />
              <span
                className={feature.included === false ? 'text-muted-foreground line-through' : ''}
              >
                {feature.label}
              </span>
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter>
        <Button
          className="w-full"
          variant={highlighted ? 'default' : 'outline'}
          onClick={onCtaClick}
        >
          {ctaLabel}
        </Button>
      </CardFooter>
    </Card>
  )
}

export { PricingCard }

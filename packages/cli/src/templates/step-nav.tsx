'use client'

import * as React from 'react'
import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface StepNavItem {
  id: string
  title: string
  description?: string
}

export interface StepNavProps {
  steps: StepNavItem[]
  currentStep: number
  onStepClick?: (index: number) => void
  className?: string
  orientation?: 'horizontal' | 'vertical'
}

export function StepNav({
  steps,
  currentStep,
  onStepClick,
  className,
  orientation = 'horizontal',
}: StepNavProps) {
  return (
    <nav
      aria-label="Progress"
      className={cn(
        orientation === 'horizontal' ? 'flex items-center gap-2' : 'flex flex-col gap-4',
        className,
      )}
    >
      {steps.map((step, index) => {
        const status =
          index < currentStep ? 'complete' : index === currentStep ? 'current' : 'upcoming'
        const clickable = onStepClick && index <= currentStep

        return (
          <React.Fragment key={step.id}>
            <button
              type="button"
              disabled={!clickable}
              onClick={() => clickable && onStepClick(index)}
              className={cn(
                'flex items-center gap-3 text-left',
                clickable && 'cursor-pointer',
                !clickable && 'cursor-default',
              )}
            >
              <span
                className={cn(
                  'flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-sm font-medium',
                  status === 'complete' && 'border-primary bg-primary text-primary-foreground',
                  status === 'current' && 'border-primary text-primary',
                  status === 'upcoming' && 'border-border text-muted-foreground',
                )}
              >
                {status === 'complete' ? <Check className="h-4 w-4" /> : index + 1}
              </span>
              <span className="hidden sm:block">
                <span className="block text-sm font-medium">{step.title}</span>
                {step.description && (
                  <span className="block text-xs text-muted-foreground">{step.description}</span>
                )}
              </span>
            </button>
            {index < steps.length - 1 && orientation === 'horizontal' && (
              <div
                className={cn(
                  'hidden h-px flex-1 sm:block',
                  index < currentStep ? 'bg-primary' : 'bg-border',
                )}
              />
            )}
          </React.Fragment>
        )
      })}
    </nav>
  )
}

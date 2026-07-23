'use client'

import type { CSSProperties, ReactNode } from 'react'
import { cn } from './lib/cn'

export interface InfiniteMarqueeProps {
  className?: string
  contentClassName?: string
  speed?: number
  direction?: 'left' | 'right'
  pauseOnHover?: boolean
  children: ReactNode
}

export function InfiniteMarquee({
  className,
  contentClassName,
  speed = 30,
  direction = 'left',
  pauseOnHover = true,
  children,
}: InfiniteMarqueeProps) {
  const animationName = direction === 'left' ? 'nasiui-marquee-left' : 'nasiui-marquee-right'

  return (
    <div
      className={cn('relative overflow-hidden', className)}
      style={
        {
          ['--marquee-duration' as string]: `${speed}s`,
        } as CSSProperties
      }
    >
      <style>{`
        @keyframes nasiui-marquee-left {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes nasiui-marquee-right {
          from { transform: translateX(-50%); }
          to { transform: translateX(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .nasiui-marquee-track { animation: none !important; }
        }
      `}</style>
      <div
        className={cn(
          'nasiui-marquee-track flex w-max items-center gap-8',
          pauseOnHover && 'hover:[animation-play-state:paused]',
          contentClassName,
        )}
        style={{
          animation: `${animationName} var(--marquee-duration) linear infinite`,
        }}
        aria-hidden
      >
        {children}
        {children}
      </div>
    </div>
  )
}

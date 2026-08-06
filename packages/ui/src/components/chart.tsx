'use client'

import * as React from 'react'
import { cn } from '../lib/cn'

export interface ChartDataPoint {
  label: string
  value: number
}

export interface ChartProps extends React.HTMLAttributes<HTMLDivElement> {
  data: ChartDataPoint[]
  type?: 'bar' | 'line'
  height?: number
  color?: string
}

function Chart({
  className,
  data,
  type = 'bar',
  height = 200,
  color = 'hsl(var(--primary))',
  ...props
}: ChartProps) {
  const max = Math.max(...data.map((d) => d.value), 1)
  const width = 100
  const padding = 8
  const innerHeight = height - padding * 2
  const step = data.length > 1 ? width / (data.length - 1) : width

  const linePoints = data
    .map((d, i) => {
      const x = padding + i * ((width - padding * 2) / Math.max(data.length - 1, 1))
      const y = padding + innerHeight - (d.value / max) * innerHeight
      return `${x},${y}`
    })
    .join(' ')

  return (
    <div className={cn('w-full', className)} {...props}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full overflow-visible"
        role="img"
        aria-label={`${type} chart`}
      >
        {type === 'bar'
          ? data.map((d, i) => {
              const barWidth = (width - padding * 2) / data.length - 2
              const barHeight = (d.value / max) * innerHeight
              const x = padding + i * ((width - padding * 2) / data.length) + 1
              const y = padding + innerHeight - barHeight
              return (
                <g key={d.label}>
                  <rect x={x} y={y} width={barWidth} height={barHeight} fill={color} rx={1} />
                  <title>{`${d.label}: ${d.value}`}</title>
                </g>
              )
            })
          : null}
        {type === 'line' ? (
          <>
            <polyline
              fill="none"
              stroke={color}
              strokeWidth={1.5}
              strokeLinejoin="round"
              strokeLinecap="round"
              points={linePoints}
            />
            {data.map((d, i) => {
              const x = padding + i * step
              const y = padding + innerHeight - (d.value / max) * innerHeight
              return <circle key={d.label} cx={x} cy={y} r={1.5} fill={color} />
            })}
          </>
        ) : null}
      </svg>
      <div className="text-muted-foreground mt-2 flex justify-between text-xs">
        {data.map((d) => (
          <span key={d.label} className="truncate">
            {d.label}
          </span>
        ))}
      </div>
    </div>
  )
}

export { Chart }

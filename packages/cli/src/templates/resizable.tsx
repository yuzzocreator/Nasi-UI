'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'

type Direction = 'horizontal' | 'vertical'

interface ResizableContextValue {
  direction: Direction
  sizes: number[]
  setSizes: React.Dispatch<React.SetStateAction<number[]>>
  panelCount: number
}

const ResizableContext = React.createContext<ResizableContextValue | null>(null)

function useResizableContext() {
  const ctx = React.useContext(ResizableContext)
  if (!ctx) throw new Error('Resizable components must be used within ResizablePanelGroup')
  return ctx
}

export interface ResizablePanelGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  direction?: Direction
  defaultSizes?: number[]
}

export function ResizablePanelGroup({
  className,
  direction = 'horizontal',
  defaultSizes,
  children,
  ...props
}: ResizablePanelGroupProps) {
  const panelCount = React.useMemo(() => {
    return React.Children.toArray(children).filter(
      (child) => React.isValidElement(child) && child.type === ResizablePanel,
    ).length
  }, [children])

  const initialSizes =
    defaultSizes ??
    Array.from({ length: panelCount }, () => Math.round(100 / Math.max(panelCount, 1)))

  const [sizes, setSizes] = React.useState(initialSizes)

  let panelIndex = 0
  let handleIndex = 0

  return (
    <ResizableContext.Provider value={{ direction, sizes, setSizes, panelCount }}>
      <div
        data-direction={direction}
        className={cn(
          'flex h-full w-full',
          direction === 'horizontal' ? 'flex-row' : 'flex-col',
          className,
        )}
        {...props}
      >
        {React.Children.map(children, (child) => {
          if (!React.isValidElement(child)) return child

          if (child.type === ResizablePanel) {
            const index = panelIndex++
            return React.cloneElement(child as React.ReactElement<ResizablePanelProps>, {
              panelIndex: index,
            })
          }

          if (child.type === ResizableHandle) {
            const index = handleIndex++
            return React.cloneElement(child as React.ReactElement<ResizableHandleProps>, {
              handleIndex: index,
            })
          }

          return child
        })}
      </div>
    </ResizableContext.Provider>
  )
}

export interface ResizablePanelProps extends React.HTMLAttributes<HTMLDivElement> {
  panelIndex?: number
  minSize?: number
}

export function ResizablePanel({
  className,
  panelIndex = 0,
  minSize = 10,
  style,
  children,
  ...props
}: ResizablePanelProps) {
  const { sizes } = useResizableContext()
  const size = sizes[panelIndex] ?? 50

  return (
    <div
      className={cn('relative overflow-auto', className)}
      style={{
        flexBasis: `${size}%`,
        flexGrow: 0,
        flexShrink: 0,
        minWidth: `${minSize}%`,
        minHeight: `${minSize}%`,
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  )
}

export interface ResizableHandleProps extends React.HTMLAttributes<HTMLDivElement> {
  withHandle?: boolean
  handleIndex?: number
}

export function ResizableHandle({
  className,
  withHandle = true,
  handleIndex = 0,
  ...props
}: ResizableHandleProps) {
  const { direction, sizes, setSizes } = useResizableContext()
  const dragging = React.useRef(false)

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    dragging.current = true
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return

    const parent = event.currentTarget.parentElement
    if (!parent) return

    const rect = parent.getBoundingClientRect()
    const isHorizontal = direction === 'horizontal'
    const total = isHorizontal ? rect.width : rect.height
    const offset = isHorizontal ? event.clientX - rect.left : event.clientY - rect.top
    const percent = (offset / total) * 100

    setSizes((prev) => {
      const next = [...prev]
      const left = next[handleIndex] ?? 50
      const right = next[handleIndex + 1] ?? 50
      const combined = left + right
      const newLeft = Math.max(10, Math.min(combined - 10, percent))
      next[handleIndex] = newLeft
      next[handleIndex + 1] = combined - newLeft
      return next
    })
  }

  const onPointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    dragging.current = false
    event.currentTarget.releasePointerCapture(event.pointerId)
  }

  return (
    <div
      role="separator"
      aria-orientation={direction === 'vertical' ? 'horizontal' : 'vertical'}
      tabIndex={0}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      className={cn(
        'bg-border relative z-10 flex shrink-0 touch-none select-none',
        direction === 'horizontal'
          ? 'w-px cursor-col-resize items-center'
          : 'h-px cursor-row-resize justify-center',
        className,
      )}
      {...props}
    >
      {withHandle && (
        <div
          className={cn(
            'bg-border rounded-sm border',
            direction === 'horizontal' ? 'h-8 w-1' : 'h-1 w-8',
          )}
        />
      )}
    </div>
  )
}

export interface SplitPaneProps {
  left: React.ReactNode
  right: React.ReactNode
  direction?: Direction
  defaultSplit?: number
  className?: string
  leftClassName?: string
  rightClassName?: string
}

export function SplitPane({
  left,
  right,
  direction = 'horizontal',
  defaultSplit = 50,
  className,
  leftClassName,
  rightClassName,
}: SplitPaneProps) {
  return (
    <ResizablePanelGroup
      direction={direction}
      defaultSizes={[defaultSplit, 100 - defaultSplit]}
      className={className}
    >
      <ResizablePanel className={leftClassName}>{left}</ResizablePanel>
      <ResizableHandle />
      <ResizablePanel className={rightClassName}>{right}</ResizablePanel>
    </ResizablePanelGroup>
  )
}

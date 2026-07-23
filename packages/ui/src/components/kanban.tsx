'use client'

import * as React from 'react'
import { cn } from '../lib/cn'
import { Badge } from './badge'
import { Card, CardContent, CardHeader, CardTitle } from './card'
import { ScrollArea } from './scroll-area'

export interface KanbanCard {
  id: string
  title: string
  description?: string
  tag?: string
}

export interface KanbanColumn {
  id: string
  title: string
  cards: KanbanCard[]
}

export interface KanbanProps extends React.HTMLAttributes<HTMLDivElement> {
  columns: KanbanColumn[]
  onCardMove?: (cardId: string, fromColumnId: string, toColumnId: string) => void
}

function Kanban({ className, columns, onCardMove, ...props }: KanbanProps) {
  const [dragging, setDragging] = React.useState<{ cardId: string; fromColumnId: string } | null>(
    null,
  )

  const handleDrop = (toColumnId: string) => {
    if (!dragging) return
    if (dragging.fromColumnId !== toColumnId) {
      onCardMove?.(dragging.cardId, dragging.fromColumnId, toColumnId)
    }
    setDragging(null)
  }

  return (
    <div className={cn('flex gap-4 overflow-x-auto pb-4', className)} {...props}>
      {columns.map((column) => (
        <div
          key={column.id}
          className="w-72 shrink-0"
          onDragOver={(e) => e.preventDefault()}
          onDrop={() => handleDrop(column.id)}
        >
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-sm font-semibold">{column.title}</h3>
            <Badge variant="secondary">{column.cards.length}</Badge>
          </div>
          <ScrollArea className="h-[420px]">
            <div className="space-y-2 pr-3">
              {column.cards.map((card) => (
                <Card
                  key={card.id}
                  draggable
                  onDragStart={() =>
                    setDragging({ cardId: card.id, fromColumnId: column.id })
                  }
                  className="cursor-grab active:cursor-grabbing"
                >
                  <CardHeader className="p-4 pb-2">
                    <CardTitle className="text-sm">{card.title}</CardTitle>
                  </CardHeader>
                  {card.description || card.tag ? (
                    <CardContent className="space-y-2 p-4 pt-0">
                      {card.description ? (
                        <p className="text-xs text-muted-foreground">{card.description}</p>
                      ) : null}
                      {card.tag ? <Badge variant="outline">{card.tag}</Badge> : null}
                    </CardContent>
                  ) : null}
                </Card>
              ))}
            </div>
          </ScrollArea>
        </div>
      ))}
    </div>
  )
}

export { Kanban }

'use client'

import * as React from 'react'
import { Send, Bot, User } from 'lucide-react'
import { cn } from '../lib/cn'
import { Avatar, AvatarFallback } from './avatar'
import { Button } from './button'
import { ScrollArea } from './scroll-area'
import { Textarea } from './textarea'

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp?: Date
}

export interface AiChatProps extends React.HTMLAttributes<HTMLDivElement> {
  messages: ChatMessage[]
  onSend?: (message: string) => void
  placeholder?: string
  loading?: boolean
}

function AiChat({
  className,
  messages,
  onSend,
  placeholder = 'Ask anything…',
  loading,
  ...props
}: AiChatProps) {
  const [input, setInput] = React.useState('')
  const bottomRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  const handleSend = () => {
    const trimmed = input.trim()
    if (!trimmed || loading) return
    onSend?.(trimmed)
    setInput('')
  }

  return (
    <div
      className={cn('bg-card flex h-[500px] flex-col overflow-hidden rounded-xl border', className)}
      {...props}
    >
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={cn('flex gap-3', msg.role === 'user' && 'flex-row-reverse')}
            >
              <Avatar className="h-8 w-8">
                <AvatarFallback>
                  {msg.role === 'user' ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                </AvatarFallback>
              </Avatar>
              <div
                className={cn(
                  'max-w-[80%] rounded-2xl px-4 py-2 text-sm',
                  msg.role === 'user'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-foreground',
                )}
              >
                {msg.content}
              </div>
            </div>
          ))}
          {loading ? (
            <div className="flex gap-3">
              <Avatar className="h-8 w-8">
                <AvatarFallback>
                  <Bot className="h-4 w-4" />
                </AvatarFallback>
              </Avatar>
              <div className="bg-muted text-muted-foreground rounded-2xl px-4 py-2 text-sm">
                Thinking…
              </div>
            </div>
          ) : null}
          <div ref={bottomRef} />
        </div>
      </ScrollArea>
      <div className="flex gap-2 border-t p-3">
        <Textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={placeholder}
          rows={1}
          className="min-h-[44px] resize-none"
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault()
              handleSend()
            }
          }}
        />
        <Button
          size="icon"
          onClick={handleSend}
          disabled={loading || !input.trim()}
          aria-label="Send"
        >
          <Send className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}

export { AiChat }

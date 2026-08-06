'use client'

import * as React from 'react'
import { Bold, Italic, List, Underline } from 'lucide-react'
import { cn } from '../lib/cn'
import { Button } from './button'
import { Separator } from './separator'

export interface RichTextEditorProps {
  value?: string
  onChange?: (html: string) => void
  placeholder?: string
  className?: string
}

function RichTextEditor({ value, onChange, placeholder, className }: RichTextEditorProps) {
  const editorRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    if (editorRef.current && value !== undefined && editorRef.current.innerHTML !== value) {
      editorRef.current.innerHTML = value
    }
  }, [value])

  const exec = (command: string) => {
    document.execCommand(command, false)
    editorRef.current?.focus()
    onChange?.(editorRef.current?.innerHTML ?? '')
  }

  return (
    <div className={cn('bg-background overflow-hidden rounded-lg border', className)}>
      <div className="flex items-center gap-1 border-b p-1">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => exec('bold')}
          aria-label="Bold"
        >
          <Bold className="h-4 w-4" />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => exec('italic')}
          aria-label="Italic"
        >
          <Italic className="h-4 w-4" />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => exec('underline')}
          aria-label="Underline"
        >
          <Underline className="h-4 w-4" />
        </Button>
        <Separator orientation="vertical" className="mx-1 h-6" />
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => exec('insertUnorderedList')}
          aria-label="Bullet list"
        >
          <List className="h-4 w-4" />
        </Button>
      </div>
      <div
        ref={editorRef}
        contentEditable
        role="textbox"
        aria-multiline
        data-placeholder={placeholder}
        className="empty:before:text-muted-foreground min-h-[160px] px-3 py-2 text-sm outline-none empty:before:content-[attr(data-placeholder)]"
        onInput={() => onChange?.(editorRef.current?.innerHTML ?? '')}
        suppressContentEditableWarning
      />
    </div>
  )
}

export { RichTextEditor }

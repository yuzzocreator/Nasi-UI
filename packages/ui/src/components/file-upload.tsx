'use client'

import * as React from 'react'
import { Upload, X, File as FileIcon } from 'lucide-react'
import { cn } from '../lib/cn'
import { Button } from './button'

export interface FileUploadProps {
  value?: File[]
  onChange?: (files: File[]) => void
  accept?: string
  multiple?: boolean
  maxSize?: number
  className?: string
}

function FileUpload({
  value = [],
  onChange,
  accept,
  multiple = true,
  maxSize = 10 * 1024 * 1024,
  className,
}: FileUploadProps) {
  const inputRef = React.useRef<HTMLInputElement>(null)
  const [dragOver, setDragOver] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)

  const addFiles = (list: FileList | null) => {
    if (!list) return
    const incoming = Array.from(list)
    const valid = incoming.filter((f) => f.size <= maxSize)
    if (valid.length < incoming.length) {
      setError(`Some files exceed ${Math.round(maxSize / 1024 / 1024)}MB limit.`)
    } else {
      setError(null)
    }
    onChange?.(multiple ? [...value, ...valid] : valid.slice(0, 1))
  }

  const removeFile = (index: number) => {
    onChange?.(value.filter((_, i) => i !== index))
  }

  return (
    <div className={cn('space-y-3', className)}>
      <div
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && inputRef.current?.click()}
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault()
          setDragOver(true)
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault()
          setDragOver(false)
          addFiles(e.dataTransfer.files)
        }}
        className={cn(
          'flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-8 text-center transition-colors',
          dragOver ? 'border-primary bg-primary/5' : 'border-input hover:border-primary/50',
        )}
      >
        <Upload className="text-muted-foreground mb-2 h-8 w-8" />
        <p className="text-sm font-medium">Drop files here or click to browse</p>
        <p className="text-muted-foreground mt-1 text-xs">
          {multiple ? 'Multiple files supported' : 'Single file only'}
        </p>
        <input
          ref={inputRef}
          type="file"
          className="hidden"
          accept={accept}
          multiple={multiple}
          onChange={(e) => addFiles(e.target.files)}
        />
      </div>
      {error ? <p className="text-destructive text-sm">{error}</p> : null}
      {value.length > 0 ? (
        <ul className="space-y-2">
          {value.map((file, index) => (
            <li
              key={`${file.name}-${index}`}
              className="bg-muted/30 flex items-center justify-between rounded-lg border px-3 py-2 text-sm"
            >
              <span className="flex items-center gap-2 truncate">
                <FileIcon className="h-4 w-4 shrink-0" />
                {file.name}
              </span>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => removeFile(index)}
                aria-label="Remove file"
              >
                <X className="h-4 w-4" />
              </Button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}

export { FileUpload }

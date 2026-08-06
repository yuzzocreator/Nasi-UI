'use client'

import * as React from 'react'
import { cn } from '../lib/cn'

export interface OtpInputProps {
  length?: number
  value?: string
  onChange?: (value: string) => void
  onComplete?: (value: string) => void
  className?: string
  disabled?: boolean
}

function OtpInput({
  length = 6,
  value = '',
  onChange,
  onComplete,
  className,
  disabled,
}: OtpInputProps) {
  const inputsRef = React.useRef<Array<HTMLInputElement | null>>([])
  const digits = value.padEnd(length, ' ').slice(0, length).split('')

  const update = (next: string) => {
    const cleaned = next.replace(/\D/g, '').slice(0, length)
    onChange?.(cleaned)
    if (cleaned.length === length) onComplete?.(cleaned)
  }

  const handleChange = (index: number, char: string) => {
    const next = digits.map((d, i) => (i === index ? char : d.trim())).join('')
    update(next)
    if (char && index < length - 1) inputsRef.current[index + 1]?.focus()
  }

  const handleKeyDown = (index: number, event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Backspace' && !digits[index]?.trim() && index > 0) {
      inputsRef.current[index - 1]?.focus()
    }
    if (event.key === 'ArrowLeft' && index > 0) inputsRef.current[index - 1]?.focus()
    if (event.key === 'ArrowRight' && index < length - 1) inputsRef.current[index + 1]?.focus()
  }

  const handlePaste = (event: React.ClipboardEvent) => {
    event.preventDefault()
    update(event.clipboardData.getData('text'))
  }

  return (
    <div className={cn('flex items-center gap-2', className)} onPaste={handlePaste}>
      {digits.map((digit, index) => (
        <input
          key={index}
          ref={(el) => {
            inputsRef.current[index] = el
          }}
          type="text"
          inputMode="numeric"
          maxLength={1}
          disabled={disabled}
          value={digit.trim()}
          aria-label={`Digit ${index + 1}`}
          onChange={(e) => handleChange(index, e.target.value.replace(/\D/g, ''))}
          onKeyDown={(e) => handleKeyDown(index, e)}
          className="border-input bg-background focus-visible:ring-ring flex h-12 w-10 rounded-lg border text-center text-lg shadow-sm focus-visible:ring-2 focus-visible:outline-none disabled:opacity-50"
        />
      ))}
    </div>
  )
}

export { OtpInput }

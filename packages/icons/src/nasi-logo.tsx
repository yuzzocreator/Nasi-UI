import * as React from 'react'
import { NasiLogoMark } from './nasi-logo-mark'

export interface NasiLogoProps extends React.SVGProps<SVGSVGElement> {
  /** Render wordmark alongside the mark */
  showWordmark?: boolean
  /** Mark size in pixels when using the combined layout */
  size?: number
}

/**
 * Full NasiUI logo — logomark with optional wordmark.
 * For mark-only usage, prefer `NasiLogoMark`.
 */
export function NasiLogo({
  showWordmark = true,
  size = 28,
  className,
  ...props
}: NasiLogoProps) {
  if (!showWordmark) {
    return <NasiLogoMark size={size} className={className} {...props} />
  }

  return (
    <span
      className={className}
      style={{ display: 'inline-flex', alignItems: 'center', gap: size * 0.28 }}
      role="img"
      aria-label="NasiUI"
    >
      <NasiLogoMark size={size} />
      <span
        style={{
          fontFamily: 'var(--font-geist-sans, system-ui, sans-serif)',
          fontSize: size * 0.58,
          fontWeight: 600,
          letterSpacing: '-0.03em',
          lineHeight: 1,
          color: 'currentColor',
        }}
      >
        Nasi<span style={{ opacity: 0.72 }}>UI</span>
      </span>
    </span>
  )
}

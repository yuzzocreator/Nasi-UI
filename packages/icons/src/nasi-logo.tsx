import * as React from 'react'

export interface NasiLogoProps extends React.SVGProps<SVGSVGElement> {
  /** Render wordmark alongside the mark */
  showWordmark?: boolean
}

export function NasiLogo({ showWordmark = true, className, ...props }: NasiLogoProps) {
  return (
    <svg
      viewBox="0 0 120 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="NasiUI"
      role="img"
      className={className}
      {...props}
    >
      <rect x="2" y="4" width="24" height="24" rx="8" fill="currentColor" fillOpacity="0.12" />
      <path
        d="M8 22V10l4 8 4-8v12"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {showWordmark ? (
        <text
          x="34"
          y="22"
          fill="currentColor"
          fontFamily="system-ui, sans-serif"
          fontSize="16"
          fontWeight="600"
        >
          NasiUI
        </text>
      ) : null}
    </svg>
  )
}

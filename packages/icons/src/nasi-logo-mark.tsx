import * as React from 'react'

const gradientId = 'nasi-logo-gradient'

export interface NasiLogoMarkProps extends React.SVGProps<SVGSVGElement> {
  size?: number
}

/**
 * NasiUI logomark — stacked component layers with a subtle electric gradient.
 */
export function NasiLogoMark({ size = 32, className, ...props }: NasiLogoMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <defs>
        <linearGradient
          id={gradientId}
          x1="4"
          y1="4"
          x2="28"
          y2="28"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#3B82F6" />
          <stop offset="1" stopColor="#6366F1" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="30" height="30" rx="9" fill={`url(#${gradientId})`} />
      <rect x="6" y="7" width="13" height="17" rx="3" fill="white" fillOpacity="0.18" />
      <rect x="9" y="10" width="13" height="17" rx="3" fill="white" fillOpacity="0.34" />
      <rect x="12" y="13" width="13" height="17" rx="3" fill="white" />
      <path
        d="M15.5 19.5h6.5M15.5 23h4"
        stroke="#3B82F6"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <circle cx="23" cy="9" r="2" fill="#93C5FD" />
    </svg>
  )
}

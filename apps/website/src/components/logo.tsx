import { cn } from '@/lib/utils'

type LogoProps = {
  className?: string
  showWordmark?: boolean
  size?: number
}

export function Logo({ className, showWordmark = true, size = 28 }: LogoProps) {
  const mark = (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <defs>
        <linearGradient
          id="nasi-logo-gradient"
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
      <rect x="1" y="1" width="30" height="30" rx="9" fill="url(#nasi-logo-gradient)" />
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

  if (!showWordmark) {
    return <span className={cn('inline-flex', className)}>{mark}</span>
  }

  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      {mark}
      <span className="text-sm font-semibold tracking-tight">
        Nasi<span className="text-muted-foreground">UI</span>
      </span>
    </span>
  )
}

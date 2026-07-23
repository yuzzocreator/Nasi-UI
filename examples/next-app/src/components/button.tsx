import * as React from 'react'

type ButtonVariant = 'default' | 'outline' | 'ghost'
type ButtonSize = 'default' | 'sm' | 'lg'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
}

const variantStyles: Record<ButtonVariant, React.CSSProperties> = {
  default: {
    background: '#0f766e',
    color: '#fff',
    border: 'none',
  },
  outline: {
    background: 'transparent',
    color: '#0f766e',
    border: '1px solid #99f6e4',
  },
  ghost: {
    background: 'transparent',
    color: '#0f766e',
    border: 'none',
  },
}

const sizeStyles: Record<ButtonSize, React.CSSProperties> = {
  default: { padding: '10px 16px', fontSize: 14 },
  sm: { padding: '8px 12px', fontSize: 13 },
  lg: { padding: '12px 20px', fontSize: 16 },
}

export function Button({
  variant = 'default',
  size = 'default',
  style,
  ...props
}: ButtonProps) {
  return (
    <button
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 10,
        fontWeight: 600,
        cursor: 'pointer',
        transition: 'opacity 150ms ease',
        ...variantStyles[variant],
        ...sizeStyles[size],
        ...style,
      }}
      {...props}
    />
  )
}

export type ThemeMode = 'light' | 'dark'

export interface ThemeTokens {
  name: string
  label: string
  description: string
  radius: string
  fontSans: string
  fontMono: string
  colors: {
    background: string
    foreground: string
    card: string
    cardForeground: string
    popover: string
    popoverForeground: string
    primary: string
    primaryForeground: string
    secondary: string
    secondaryForeground: string
    muted: string
    mutedForeground: string
    accent: string
    accentForeground: string
    destructive: string
    destructiveForeground: string
    border: string
    input: string
    ring: string
    success: string
    warning: string
  }
  shadows: {
    sm: string
    md: string
    lg: string
    glow: string
  }
  motion: {
    durationFast: string
    durationNormal: string
    durationSlow: string
    ease: string
  }
}

export const themePresets: ThemeTokens[] = [
  {
    name: 'light',
    label: 'Light',
    description: 'Clean daylight defaults with soft contrast.',
    radius: '0.75rem',
    fontSans: '"Geist", "Segoe UI", sans-serif',
    fontMono: '"Geist Mono", ui-monospace, monospace',
    colors: {
      background: '0 0% 100%',
      foreground: '240 10% 4%',
      card: '0 0% 100%',
      cardForeground: '240 10% 4%',
      popover: '0 0% 100%',
      popoverForeground: '240 10% 4%',
      primary: '221 83% 53%',
      primaryForeground: '0 0% 100%',
      secondary: '240 5% 96%',
      secondaryForeground: '240 6% 10%',
      muted: '240 5% 96%',
      mutedForeground: '240 4% 46%',
      accent: '240 5% 96%',
      accentForeground: '240 6% 10%',
      destructive: '0 84% 60%',
      destructiveForeground: '0 0% 98%',
      border: '240 6% 90%',
      input: '240 6% 90%',
      ring: '221 83% 53%',
      success: '142 71% 45%',
      warning: '38 92% 50%',
    },
    shadows: {
      sm: '0 1px 2px rgba(15, 23, 42, 0.06)',
      md: '0 8px 24px rgba(15, 23, 42, 0.08)',
      lg: '0 24px 48px rgba(15, 23, 42, 0.12)',
      glow: '0 0 0 1px rgba(59, 130, 246, 0.2), 0 8px 30px rgba(59, 130, 246, 0.25)',
    },
    motion: {
      durationFast: '120ms',
      durationNormal: '220ms',
      durationSlow: '420ms',
      ease: 'cubic-bezier(0.22, 1, 0.36, 1)',
    },
  },
  {
    name: 'dark',
    label: 'Dark',
    description: 'Deep charcoal surfaces with luminous accents.',
    radius: '0.75rem',
    fontSans: '"Geist", "Segoe UI", sans-serif',
    fontMono: '"Geist Mono", ui-monospace, monospace',
    colors: {
      background: '240 10% 4%',
      foreground: '0 0% 98%',
      card: '240 6% 8%',
      cardForeground: '0 0% 98%',
      popover: '240 6% 8%',
      popoverForeground: '0 0% 98%',
      primary: '217 91% 60%',
      primaryForeground: '222 47% 11%',
      secondary: '240 4% 16%',
      secondaryForeground: '0 0% 98%',
      muted: '240 4% 16%',
      mutedForeground: '240 5% 65%',
      accent: '240 4% 16%',
      accentForeground: '0 0% 98%',
      destructive: '0 72% 51%',
      destructiveForeground: '0 0% 98%',
      border: '240 4% 16%',
      input: '240 4% 16%',
      ring: '217 91% 60%',
      success: '142 71% 45%',
      warning: '38 92% 50%',
    },
    shadows: {
      sm: '0 1px 2px rgba(0, 0, 0, 0.4)',
      md: '0 10px 30px rgba(0, 0, 0, 0.45)',
      lg: '0 30px 60px rgba(0, 0, 0, 0.55)',
      glow: '0 0 0 1px rgba(96, 165, 250, 0.25), 0 12px 40px rgba(59, 130, 246, 0.35)',
    },
    motion: {
      durationFast: '120ms',
      durationNormal: '220ms',
      durationSlow: '420ms',
      ease: 'cubic-bezier(0.22, 1, 0.36, 1)',
    },
  },
  {
    name: 'glass',
    label: 'Glass',
    description: 'Frosted translucency with soft blur and glow.',
    radius: '1rem',
    fontSans: '"Geist", "Segoe UI", sans-serif',
    fontMono: '"Geist Mono", ui-monospace, monospace',
    colors: {
      background: '220 40% 98%',
      foreground: '222 47% 11%',
      card: '0 0% 100% / 0.7',
      cardForeground: '222 47% 11%',
      popover: '0 0% 100% / 0.85',
      popoverForeground: '222 47% 11%',
      primary: '199 89% 48%',
      primaryForeground: '0 0% 100%',
      secondary: '210 40% 96%',
      secondaryForeground: '222 47% 11%',
      muted: '210 40% 96%',
      mutedForeground: '215 16% 47%',
      accent: '199 89% 48%',
      accentForeground: '0 0% 100%',
      destructive: '0 84% 60%',
      destructiveForeground: '0 0% 98%',
      border: '214 32% 91%',
      input: '214 32% 91%',
      ring: '199 89% 48%',
      success: '160 84% 39%',
      warning: '32 95% 44%',
    },
    shadows: {
      sm: '0 1px 2px rgba(14, 165, 233, 0.08)',
      md: '0 12px 40px rgba(14, 165, 233, 0.12)',
      lg: '0 30px 80px rgba(14, 165, 233, 0.18)',
      glow: '0 0 40px rgba(56, 189, 248, 0.35)',
    },
    motion: {
      durationFast: '140ms',
      durationNormal: '260ms',
      durationSlow: '480ms',
      ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
    },
  },
  {
    name: 'modern',
    label: 'Modern',
    description: 'Vivid indigo primary with crisp geometry.',
    radius: '0.5rem',
    fontSans: '"Geist", "Segoe UI", sans-serif',
    fontMono: '"Geist Mono", ui-monospace, monospace',
    colors: {
      background: '0 0% 100%',
      foreground: '224 71% 4%',
      card: '0 0% 100%',
      cardForeground: '224 71% 4%',
      popover: '0 0% 100%',
      popoverForeground: '224 71% 4%',
      primary: '243 75% 59%',
      primaryForeground: '0 0% 100%',
      secondary: '220 14% 96%',
      secondaryForeground: '224 71% 4%',
      muted: '220 14% 96%',
      mutedForeground: '220 9% 46%',
      accent: '243 75% 59%',
      accentForeground: '0 0% 100%',
      destructive: '0 84% 60%',
      destructiveForeground: '0 0% 98%',
      border: '220 13% 91%',
      input: '220 13% 91%',
      ring: '243 75% 59%',
      success: '142 71% 45%',
      warning: '38 92% 50%',
    },
    shadows: {
      sm: '0 1px 2px rgba(79, 70, 229, 0.08)',
      md: '0 10px 30px rgba(79, 70, 229, 0.12)',
      lg: '0 24px 60px rgba(79, 70, 229, 0.18)',
      glow: '0 0 0 1px rgba(99, 102, 241, 0.2), 0 10px 40px rgba(99, 102, 241, 0.3)',
    },
    motion: {
      durationFast: '100ms',
      durationNormal: '200ms',
      durationSlow: '400ms',
      ease: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
    },
  },
  {
    name: 'minimal',
    label: 'Minimal',
    description: 'Quiet neutrals and generous whitespace.',
    radius: '0.375rem',
    fontSans: '"Geist", "Segoe UI", sans-serif',
    fontMono: '"Geist Mono", ui-monospace, monospace',
    colors: {
      background: '0 0% 99%',
      foreground: '0 0% 9%',
      card: '0 0% 100%',
      cardForeground: '0 0% 9%',
      popover: '0 0% 100%',
      popoverForeground: '0 0% 9%',
      primary: '0 0% 9%',
      primaryForeground: '0 0% 98%',
      secondary: '0 0% 96%',
      secondaryForeground: '0 0% 9%',
      muted: '0 0% 96%',
      mutedForeground: '0 0% 45%',
      accent: '0 0% 96%',
      accentForeground: '0 0% 9%',
      destructive: '0 72% 51%',
      destructiveForeground: '0 0% 98%',
      border: '0 0% 90%',
      input: '0 0% 90%',
      ring: '0 0% 9%',
      success: '142 71% 45%',
      warning: '38 92% 50%',
    },
    shadows: {
      sm: '0 1px 2px rgba(0, 0, 0, 0.04)',
      md: '0 8px 20px rgba(0, 0, 0, 0.06)',
      lg: '0 20px 40px rgba(0, 0, 0, 0.08)',
      glow: '0 0 0 1px rgba(0, 0, 0, 0.08)',
    },
    motion: {
      durationFast: '100ms',
      durationNormal: '180ms',
      durationSlow: '320ms',
      ease: 'cubic-bezier(0.25, 0.1, 0.25, 1)',
    },
  },
  {
    name: 'corporate',
    label: 'Corporate',
    description: 'Trustworthy navy and restrained gold accents.',
    radius: '0.5rem',
    fontSans: '"Geist", "Segoe UI", sans-serif',
    fontMono: '"Geist Mono", ui-monospace, monospace',
    colors: {
      background: '210 40% 98%',
      foreground: '222 47% 11%',
      card: '0 0% 100%',
      cardForeground: '222 47% 11%',
      popover: '0 0% 100%',
      popoverForeground: '222 47% 11%',
      primary: '215 70% 30%',
      primaryForeground: '0 0% 100%',
      secondary: '210 40% 96%',
      secondaryForeground: '222 47% 11%',
      muted: '210 40% 96%',
      mutedForeground: '215 16% 47%',
      accent: '43 74% 49%',
      accentForeground: '222 47% 11%',
      destructive: '0 84% 60%',
      destructiveForeground: '0 0% 98%',
      border: '214 32% 91%',
      input: '214 32% 91%',
      ring: '215 70% 30%',
      success: '142 71% 45%',
      warning: '38 92% 50%',
    },
    shadows: {
      sm: '0 1px 2px rgba(15, 23, 42, 0.06)',
      md: '0 10px 28px rgba(15, 23, 42, 0.1)',
      lg: '0 24px 50px rgba(15, 23, 42, 0.14)',
      glow: '0 0 0 1px rgba(180, 140, 40, 0.25)',
    },
    motion: {
      durationFast: '120ms',
      durationNormal: '220ms',
      durationSlow: '400ms',
      ease: 'cubic-bezier(0.22, 1, 0.36, 1)',
    },
  },
  {
    name: 'apple',
    label: 'Apple',
    description: 'Soft system blues and refined translucency.',
    radius: '0.875rem',
    fontSans: '"SF Pro Display", "Geist", sans-serif',
    fontMono: '"SF Mono", "Geist Mono", monospace',
    colors: {
      background: '0 0% 98%',
      foreground: '0 0% 7%',
      card: '0 0% 100%',
      cardForeground: '0 0% 7%',
      popover: '0 0% 100%',
      popoverForeground: '0 0% 7%',
      primary: '211 100% 50%',
      primaryForeground: '0 0% 100%',
      secondary: '240 5% 96%',
      secondaryForeground: '0 0% 7%',
      muted: '240 5% 96%',
      mutedForeground: '0 0% 45%',
      accent: '211 100% 50%',
      accentForeground: '0 0% 100%',
      destructive: '0 84% 60%',
      destructiveForeground: '0 0% 98%',
      border: '0 0% 90%',
      input: '0 0% 90%',
      ring: '211 100% 50%',
      success: '142 71% 45%',
      warning: '38 92% 50%',
    },
    shadows: {
      sm: '0 1px 2px rgba(0, 0, 0, 0.05)',
      md: '0 12px 32px rgba(0, 0, 0, 0.08)',
      lg: '0 28px 64px rgba(0, 0, 0, 0.12)',
      glow: '0 0 0 4px rgba(0, 122, 255, 0.15)',
    },
    motion: {
      durationFast: '140ms',
      durationNormal: '280ms',
      durationSlow: '500ms',
      ease: 'cubic-bezier(0.25, 0.1, 0.25, 1)',
    },
  },
  {
    name: 'material',
    label: 'Material',
    description: 'Google Material-inspired tonal surfaces.',
    radius: '1rem',
    fontSans: '"Roboto Flex", "Geist", sans-serif',
    fontMono: '"Roboto Mono", monospace',
    colors: {
      background: '0 0% 98%',
      foreground: '0 0% 13%',
      card: '0 0% 100%',
      cardForeground: '0 0% 13%',
      popover: '0 0% 100%',
      popoverForeground: '0 0% 13%',
      primary: '262 52% 47%',
      primaryForeground: '0 0% 100%',
      secondary: '291 47% 96%',
      secondaryForeground: '262 52% 30%',
      muted: '0 0% 96%',
      mutedForeground: '0 0% 45%',
      accent: '291 47% 96%',
      accentForeground: '262 52% 30%',
      destructive: '0 84% 60%',
      destructiveForeground: '0 0% 98%',
      border: '0 0% 90%',
      input: '0 0% 90%',
      ring: '262 52% 47%',
      success: '142 71% 45%',
      warning: '38 92% 50%',
    },
    shadows: {
      sm: '0 1px 2px rgba(103, 58, 183, 0.08)',
      md: '0 8px 24px rgba(103, 58, 183, 0.12)',
      lg: '0 20px 48px rgba(103, 58, 183, 0.16)',
      glow: '0 0 0 1px rgba(103, 58, 183, 0.2)',
    },
    motion: {
      durationFast: '100ms',
      durationNormal: '200ms',
      durationSlow: '400ms',
      ease: 'cubic-bezier(0.4, 0, 0.2, 1)',
    },
  },
  {
    name: 'cyberpunk',
    label: 'Cyberpunk',
    description: 'Neon magenta and cyan on near-black.',
    radius: '0.25rem',
    fontSans: '"Geist", "Segoe UI", sans-serif',
    fontMono: '"Geist Mono", monospace',
    colors: {
      background: '260 40% 4%',
      foreground: '180 100% 90%',
      card: '260 35% 8%',
      cardForeground: '180 100% 90%',
      popover: '260 35% 8%',
      popoverForeground: '180 100% 90%',
      primary: '320 100% 60%',
      primaryForeground: '260 40% 4%',
      secondary: '190 100% 45%',
      secondaryForeground: '260 40% 4%',
      muted: '260 20% 14%',
      mutedForeground: '180 40% 70%',
      accent: '190 100% 45%',
      accentForeground: '260 40% 4%',
      destructive: '0 100% 60%',
      destructiveForeground: '0 0% 100%',
      border: '260 25% 18%',
      input: '260 25% 18%',
      ring: '320 100% 60%',
      success: '150 100% 45%',
      warning: '45 100% 50%',
    },
    shadows: {
      sm: '0 0 8px rgba(255, 0, 170, 0.25)',
      md: '0 0 24px rgba(0, 255, 255, 0.2)',
      lg: '0 0 48px rgba(255, 0, 170, 0.35)',
      glow: '0 0 20px rgba(255, 0, 170, 0.6), 0 0 40px rgba(0, 255, 255, 0.3)',
    },
    motion: {
      durationFast: '80ms',
      durationNormal: '160ms',
      durationSlow: '320ms',
      ease: 'cubic-bezier(0.1, 0.9, 0.2, 1)',
    },
  },
  {
    name: 'luxury',
    label: 'Luxury',
    description: 'Warm black, champagne gold, and quiet elegance.',
    radius: '0.25rem',
    fontSans: '"Cormorant Garamond", "Georgia", serif',
    fontMono: '"Geist Mono", monospace',
    colors: {
      background: '30 10% 6%',
      foreground: '40 30% 92%',
      card: '30 10% 9%',
      cardForeground: '40 30% 92%',
      popover: '30 10% 9%',
      popoverForeground: '40 30% 92%',
      primary: '40 55% 55%',
      primaryForeground: '30 10% 6%',
      secondary: '30 8% 16%',
      secondaryForeground: '40 30% 92%',
      muted: '30 8% 16%',
      mutedForeground: '35 15% 65%',
      accent: '40 55% 55%',
      accentForeground: '30 10% 6%',
      destructive: '0 65% 50%',
      destructiveForeground: '0 0% 98%',
      border: '30 8% 20%',
      input: '30 8% 20%',
      ring: '40 55% 55%',
      success: '142 40% 45%',
      warning: '38 70% 50%',
    },
    shadows: {
      sm: '0 1px 2px rgba(0, 0, 0, 0.4)',
      md: '0 12px 32px rgba(0, 0, 0, 0.45)',
      lg: '0 28px 64px rgba(0, 0, 0, 0.55)',
      glow: '0 0 30px rgba(212, 175, 55, 0.25)',
    },
    motion: {
      durationFast: '160ms',
      durationNormal: '300ms',
      durationSlow: '560ms',
      ease: 'cubic-bezier(0.22, 1, 0.36, 1)',
    },
  },
]

export function getTheme(name: string) {
  return themePresets.find((theme) => theme.name === name) ?? themePresets[0]!
}

export function themeToCssVariables(theme: ThemeTokens) {
  const entries = Object.entries(theme.colors).map(([key, value]) => {
    const cssKey = key.replace(/([A-Z])/g, '-$1').toLowerCase()
    return `  --${cssKey}: ${value};`
  })

  return `:root[data-theme="${theme.name}"] {
${entries.join('\n')}
  --radius: ${theme.radius};
  --font-sans: ${theme.fontSans};
  --font-mono: ${theme.fontMono};
  --shadow-sm: ${theme.shadows.sm};
  --shadow-md: ${theme.shadows.md};
  --shadow-lg: ${theme.shadows.lg};
  --shadow-glow: ${theme.shadows.glow};
  --duration-fast: ${theme.motion.durationFast};
  --duration-normal: ${theme.motion.durationNormal};
  --duration-slow: ${theme.motion.durationSlow};
  --ease-nasi: ${theme.motion.ease};
}`
}

export function exportThemeJson(theme: ThemeTokens) {
  return JSON.stringify(theme, null, 2)
}

export function createCustomTheme(
  base: ThemeTokens,
  overrides: Partial<ThemeTokens> & { name: string; label: string },
): ThemeTokens {
  return {
    ...base,
    ...overrides,
    colors: { ...base.colors, ...overrides.colors },
    shadows: { ...base.shadows, ...overrides.shadows },
    motion: { ...base.motion, ...overrides.motion },
  }
}

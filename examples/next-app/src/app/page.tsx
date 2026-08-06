import type { Metadata } from 'next'
import { Button } from '@/components/button'

export const metadata: Metadata = {
  title: 'NasiUI Example',
  description: 'Minimal Next.js app demonstrating NasiUI-style components',
}

export default function HomePage() {
  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        background: 'linear-gradient(180deg, #f0fdfa 0%, #ffffff 100%)',
        fontFamily: 'system-ui, sans-serif',
        padding: 24,
      }}
    >
      <div style={{ maxWidth: 480, textAlign: 'center' }}>
        <p
          style={{
            color: '#0f766e',
            fontWeight: 600,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            fontSize: 12,
          }}
        >
          NasiUI Example
        </p>
        <h1 style={{ fontSize: 36, fontWeight: 700, marginTop: 12, letterSpacing: '-0.02em' }}>
          Self-contained components
        </h1>
        <p style={{ color: '#525252', lineHeight: 1.6, marginTop: 12 }}>
          This example ships a minimal Button component you can copy into any Next.js project — no
          monorepo dependencies required.
        </p>
        <div
          style={{
            display: 'flex',
            gap: 12,
            justifyContent: 'center',
            marginTop: 24,
            flexWrap: 'wrap',
          }}
        >
          <Button>Get started</Button>
          <Button variant="outline">Documentation</Button>
          <Button variant="ghost" size="sm">
            Learn more
          </Button>
        </div>
      </div>
    </main>
  )
}

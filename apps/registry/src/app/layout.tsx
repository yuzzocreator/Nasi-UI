import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'NasiUI Registry',
  description: 'Public component registry for NasiUI',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          fontFamily: 'system-ui, sans-serif',
          background: '#fafafa',
          color: '#171717',
        }}
      >
        {children}
      </body>
    </html>
  )
}

import { getRegistryItemNames } from '@/lib/registry-data'

export default function HomePage() {
  const items = getRegistryItemNames()

  return (
    <main style={{ maxWidth: 720, margin: '0 auto', padding: '4rem 1.5rem' }}>
      <p
        style={{
          fontSize: 14,
          fontWeight: 600,
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          color: '#737373',
        }}
      >
        NasiUI Registry
      </p>
      <h1 style={{ fontSize: 40, fontWeight: 700, letterSpacing: '-0.02em', marginTop: 12 }}>
        Public component registry
      </h1>
      <p style={{ fontSize: 18, lineHeight: 1.6, color: '#525252', marginTop: 16 }}>
        A shadcn-style registry API for installing NasiUI components into your project. Fetch JSON
        definitions and copy source files directly into your codebase.
      </p>

      <section style={{ marginTop: 48 }}>
        <h2 style={{ fontSize: 20, fontWeight: 600 }}>Endpoints</h2>
        <ul style={{ marginTop: 16, paddingLeft: 20, lineHeight: 1.8, color: '#404040' }}>
          <li>
            <code>GET /r/index.json</code> — list all registry items
          </li>
          <li>
            <code>GET /r/[name].json</code> — fetch a component definition
          </li>
          <li>
            <code>GET /api/registry</code> — registry index (JSON)
          </li>
          <li>
            <code>GET /api/health</code> — health check
          </li>
        </ul>
      </section>

      <section style={{ marginTop: 48 }}>
        <h2 style={{ fontSize: 20, fontWeight: 600 }}>Available components</h2>
        <div style={{ display: 'grid', gap: 12, marginTop: 16 }}>
          {items.map((name) => (
            <a
              key={name}
              href={`/r/${name}.json`}
              style={{
                display: 'block',
                padding: '16px 20px',
                borderRadius: 12,
                border: '1px solid #e5e5e5',
                background: '#fff',
                color: 'inherit',
                textDecoration: 'none',
              }}
            >
              <strong>{name}</strong>
              <span style={{ marginLeft: 8, color: '#737373', fontSize: 14 }}>/r/{name}.json</span>
            </a>
          ))}
        </div>
      </section>

      <section
        style={{
          marginTop: 48,
          padding: 24,
          borderRadius: 12,
          background: '#171717',
          color: '#fafafa',
        }}
      >
        <h2 style={{ fontSize: 18, fontWeight: 600 }}>CLI usage</h2>
        <pre style={{ marginTop: 12, overflow: 'auto', fontSize: 14 }}>
          {`npx @nasiui/cli add button
npx @nasiui/cli add hero --registry http://localhost:3003`}
        </pre>
      </section>
    </main>
  )
}

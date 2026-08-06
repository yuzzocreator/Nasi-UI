import type { Metadata } from 'next'
import { RegistryExplorer } from '@/components/registry-explorer'

export const metadata: Metadata = {
  title: 'Registry',
  description:
    'Explore the NasiUI registry. Install components, blocks, hooks, and themes via CLI.',
}

export default function RegistryPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="mb-10">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Registry</h1>
        <p className="text-muted-foreground mt-3 max-w-2xl">
          Explore the NasiUI registry. Components, blocks, hooks, and themes ready to install via
          CLI.
        </p>
      </div>
      <RegistryExplorer />
    </div>
  )
}

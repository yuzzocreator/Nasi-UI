import { copyFileSync } from 'node:fs'
import { defineConfig } from 'tsup'

export default defineConfig({
  entry: ['src/index.ts', 'src/registry.ts'],
  format: ['esm'],
  dts: true,
  clean: true,
  sourcemap: true,
  external: [
    'react',
    'react-dom',
    'react/jsx-runtime',
    'motion',
    'motion/react',
    'lucide-react',
    'react-hook-form',
    '@hookform/resolvers',
    '@hookform/resolvers/zod',
    'zod',
    /^@radix-ui\//,
  ],
  onSuccess: () => {
    copyFileSync('src/styles.css', 'dist/styles.css')
  },
})

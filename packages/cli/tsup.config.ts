import { defineConfig } from 'tsup'

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm'],
  target: 'node18',
  platform: 'node',
  clean: true,
  dts: true,
  sourcemap: true,
  external: ['@nasiui/templates'],
  banner: {
    js: '#!/usr/bin/env node',
  },
})

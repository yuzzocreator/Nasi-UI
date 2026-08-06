import { defineConfig, devices } from '@playwright/test'

const websitePort = 4173
const docsPort = 4174

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: process.env.CI ? 'github' : 'list',
  timeout: 60_000,
  use: {
    trace: 'on-first-retry',
    ...devices['Desktop Chrome'],
  },
  projects: [
    {
      name: 'website',
      testMatch: /website\.spec\.ts/,
      use: { baseURL: `http://127.0.0.1:${websitePort}` },
    },
    {
      name: 'docs',
      testMatch: /docs\.spec\.ts/,
      use: { baseURL: `http://127.0.0.1:${docsPort}` },
    },
  ],
  webServer: [
    {
      command: `pnpm --filter @nasiui/website exec next start --hostname 127.0.0.1 --port ${websitePort}`,
      url: `http://127.0.0.1:${websitePort}`,
      reuseExistingServer: false,
      timeout: 120_000,
    },
    {
      command: `pnpm --filter @nasiui/docs exec next start --hostname 127.0.0.1 --port ${docsPort}`,
      url: `http://127.0.0.1:${docsPort}`,
      reuseExistingServer: false,
      timeout: 120_000,
    },
  ],
})

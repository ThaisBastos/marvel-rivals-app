import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  /* Permite execução paralela localmente */
  fullyParallel: true,

  /* Impede test.only no pipeline */
  forbidOnly: !!process.env.CI,

  /* Repete testes somente no CI */
  retries: process.env.CI ? 2 : 0,

  /* No CI executa um worker por vez */
  workers: process.env.CI ? 1 : undefined,

  /* Relatórios da execução */
  reporter: [
    ['list'],
    [
      'html',
      {
        outputFolder: 'playwright-report',
        open: 'never',
      },
    ],
    [
      'json',
      {
        outputFile: 'reports/playwright-results.json',
      },
    ],
  ],

  use: {
    /* Evidências geradas em caso de falha */
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
      },
    },

    {
      name: 'firefox',
      use: {
        ...devices['Desktop Firefox'],
      },
    },

    {
      name: 'webkit',
      use: {
        ...devices['Desktop Safari'],
      },
    },
  ],
});
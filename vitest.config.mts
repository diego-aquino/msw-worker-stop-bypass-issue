/// <reference types="vitest" />

import { defineConfig } from 'vitest/config';

export default defineConfig({
  publicDir: 'public',
  test: {
    globals: true,
    setupFiles: [],
    clearMocks: true,
    projects: [
      {
        extends: true,
        test: {
          name: 'node',
          environment: 'node',
          include: ['./*.node.test.ts'],
        },
      },
      {
        extends: true,
        test: {
          name: 'browser',
          include: ['./*.browser.test.ts'],
          browser: {
            instances: [{ browser: 'chromium' }],
            provider: 'playwright',
            enabled: true,
            headless: true,
            screenshotFailures: false,
          },
        },
      },
    ],
  },
});

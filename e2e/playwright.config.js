import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  use: {
    headless: true,
    browserName: "firefox"
  },

  projects: [
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
  ],
});

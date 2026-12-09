import { defineConfig } from '@playwright/test';

const port = Number(process.env.SITE_TEST_PORT ?? 8010);
const baseURL = `http://127.0.0.1:${port}`;

export default defineConfig({
  testDir: './viste/e2e',
  outputDir: '../test-results/site',
  use: { baseURL },
  webServer: {
    command: `./node_modules/.bin/vite preview --host 127.0.0.1 --port ${port} --strictPort`,
    url: baseURL,
    reuseExistingServer: !process.env.CI,
  },
});

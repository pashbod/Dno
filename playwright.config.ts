import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: 'tests', timeout: 60000,
  use: { baseURL: 'http://localhost:5180', viewport: { width: 390, height: 844 }, hasTouch: true, locale: 'uk-UA' },
  webServer: { command: 'npx http-server www -p 5180 -c-1 -s', url: 'http://localhost:5180', reuseExistingServer: true },
});

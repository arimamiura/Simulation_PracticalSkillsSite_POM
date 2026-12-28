import { defineConfig } from '@playwright/test';

export default defineConfig({
  // 既定は練習問題。模範解答を動かすときは TEST_DIR=answers（npm run test:answers）
  testDir: process.env.TEST_DIR || './tests',
  timeout: 30_000,
  expect: { timeout: 5_000 },
  use: {
    baseURL: process.env.BASE_URL || 'https://ssi-bookshelf-practice.web.app',
    headless: true,
    screenshot: 'only-on-failure',
    // 動画（video）は付属の ffmpeg が必要になるので使わない
  },
  projects: [
    {
      name: 'chromium',
      // PCに入っている Google Chrome で動かす（npx playwright install は不要）
      use: { browserName: 'chromium', channel: 'chrome' },
    },
  ],
});

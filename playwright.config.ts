import { defineConfig, devices } from '@playwright/test';
import { config } from 'dotenv';

config();

const visualTestTool = process.env.VISUAL_TEST_TOOL || 'percy';

const reporters: any[] = [['html'], ['list']];

// Percy uses CLI wrapper so no need to add reporter here
if (visualTestTool === 'percy') {
  try {
    require('@percy/playwright');
  } catch (e) {
    console.warn('Percy not found - install @percy/playwright');
  }
}

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: reporters,
  use: {
    baseURL: 'https://automationexercise.com',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],

  webServer: {
    command: 'echo "No local server needed - using automationexercise.com"',
    port: 3000,
    reuseExistingServer: true,
  },
});


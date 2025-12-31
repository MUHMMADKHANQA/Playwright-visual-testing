import { test, expect } from '@playwright/test';
import { takeVisualSnapshot } from '../utils/visual-testing';

test.describe('Login Page Visual Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
    await page.waitForLoadState('networkidle');
  });

  test('should match login page visual snapshot', async ({ page }) => {
    await takeVisualSnapshot(page, 'Login Page - Full Page', { fullPage: true });
  });

  test('should match login form snapshot', async ({ page }) => {
    const loginForm = page.locator('form[action="/login"]').first();
    await expect(loginForm).toBeVisible();
    await takeVisualSnapshot(page, 'Login Page - Login Form', {
      clip: await loginForm.boundingBox() || undefined
    });
  });
});


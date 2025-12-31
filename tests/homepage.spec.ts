import { test, expect } from '@playwright/test';
import { takeVisualSnapshot } from '../utils/visual-testing';

test.describe('Homepage Visual Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test('should match homepage visual snapshot', async ({ page }) => {
    await takeVisualSnapshot(page, 'Homepage - Full Page', { fullPage: true });
  });

  test('should match homepage header snapshot', async ({ page }) => {
    const header = page.locator('header');
    await expect(header).toBeVisible();
    await takeVisualSnapshot(page, 'Homepage - Header', {
      clip: await header.boundingBox() || undefined
    });
  });

  test('should match featured products section', async ({ page }) => {
    const featuredSection = page.locator('.features_items');
    await expect(featuredSection).toBeVisible();
    await takeVisualSnapshot(page, 'Homepage - Featured Products', {
      clip: await featuredSection.boundingBox() || undefined
    });
  });

  test('should match categories section', async ({ page }) => {
    const categoriesSection = page.locator('.left-sidebar');
    await expect(categoriesSection).toBeVisible();
    await takeVisualSnapshot(page, 'Homepage - Categories', {
      clip: await categoriesSection.boundingBox() || undefined
    });
  });
});


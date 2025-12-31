import { test, expect } from '@playwright/test';
import { takeVisualSnapshot } from '../utils/visual-testing';

test.describe('Products Page Visual Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/products');
    await page.waitForLoadState('networkidle');
  });

  test('should match products page visual snapshot', async ({ page }) => {
    await takeVisualSnapshot(page, 'Products Page - Full Page', { fullPage: true });
  });

  test('should match product grid snapshot', async ({ page }) => {
    const productGrid = page.locator('.features_items');
    await expect(productGrid).toBeVisible();
    await takeVisualSnapshot(page, 'Products Page - Product Grid', {
      clip: await productGrid.boundingBox() || undefined
    });
  });

  test('should match product card snapshot', async ({ page }) => {
    const firstProduct = page.locator('.single-products').first();
    await expect(firstProduct).toBeVisible();
    await takeVisualSnapshot(page, 'Products Page - Product Card', {
      clip: await firstProduct.boundingBox() || undefined
    });
  });
});


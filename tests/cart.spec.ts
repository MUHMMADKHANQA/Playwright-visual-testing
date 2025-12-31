import { test, expect } from '@playwright/test';
import { takeVisualSnapshot } from '../utils/visual-testing';

test.describe('Cart Page Visual Tests', () => {
  test('should match cart page visual snapshot', async ({ page }) => {
    await page.goto('/view_cart');
    await page.waitForLoadState('networkidle');
    
    await takeVisualSnapshot(page, 'Cart Page - Empty State', { fullPage: true });
  });

  test('should match cart with items snapshot', async ({ page }) => {
    await page.goto('/products');
    await page.waitForLoadState('networkidle');
    
    // try to add something to cart
    const addToCartButton = page.locator('.add-to-cart').first();
    if (await addToCartButton.isVisible()) {
      await addToCartButton.click();
      await page.waitForTimeout(1000); // wait for modal
    }
    
    await page.goto('/view_cart');
    await page.waitForLoadState('networkidle');
    
    await takeVisualSnapshot(page, 'Cart Page - With Items', { fullPage: true });
  });
});


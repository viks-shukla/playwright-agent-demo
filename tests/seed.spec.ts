import { test, expect } from '@playwright/test';

test.describe('Test group', () => {
  test('seed', async ({ page }) => {
    await page.goto('https://www.ishares.com/us/products/etf-investments#');
    await page.waitForLoadState('load');
  
  });
});

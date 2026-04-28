import { test, expect } from '@playwright/test';

// spec: docs/test-plans/toffeelive-test-plan.md
// seed: tests/seed.spec.ts

test.describe('Home Page Load', () => {
  test('Verify Home Page Loads Correctly', async ({ page }) => {
    // 1. Navigate to https://toffeelive.com/
    await page.goto('https://toffeelive.com/');

    // 2. Wait for page to fully load
    await page.waitForLoadState('load');

    // 3. Verify all main navigation elements are visible
    await expect(page.getByRole('banner').getByRole('link', { name: 'Toffee' })).toBeVisible();
    await expect(page.getByRole('banner').getByRole('link', { name: 'Live TV' })).toBeVisible();
    await expect(page.getByRole('banner').getByRole('link', { name: 'Drama' })).toBeVisible();
    await expect(page.getByRole('banner').getByRole('link', { name: 'Movies' })).toBeVisible();
    await expect(page.getByRole('banner').getByRole('link', { name: 'Web Series' })).toBeVisible();
    await expect(page.getByRole('banner').getByRole('link', { name: 'Premium Plans' })).toBeVisible();
    await expect(page.getByRole('banner').getByRole('button', { name: 'Search' })).toBeVisible();
    await expect(page.getByRole('banner').getByRole('button', { name: 'Sign in' })).toBeVisible();
  });
});
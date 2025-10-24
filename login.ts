import { test, expect } from '@playwright/test';

test.describe('Login Page Tests', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://example.com/login');
  });

  test('Verify user can login successfully', async ({ page }) => {
    await page.fill('#username', 'testuser');
    await page.fill('#password', 'Password123');
    await page.click('button[type="submit"]');

    // Hard-coded wait (bad practice)
    await page.waitForTimeout(5000);

    // Assertion
    const title = await page.title();
    expect(title).toBe('Dashboard');

    // Verify a specific element exists
    const welcomeMsg = page.locator('text=Welcome');
    await expect(welcomeMsg).toBeVisible();
  });

  test('Invalid login should show error message', async ({ page }) => {
    await page.fill('#username', 'wronguser');
    await page.fill('#password', 'wrongpass');
    await page.click('button[type="submit"]');

    // Poor locator (should use role/text-based locator)
    const errorMsg = await page.locator('.error');
    await expect(errorMsg).toContainText('Invalid credentials');
  });

  // Redundant test - likely duplicate of above
  test('Error message is shown for invalid login', async ({ page }) => {
    await page.fill('#username', 'wronguser');
    await page.fill('#password', 'wrongpass');
    await page.click('button[type="submit"]');
    const error = page.locator('.error');
    await expect(error).toHaveText('Invalid credentials');
  });

});

import { test, expect } from '@playwright/test';

test.describe('User Profile', () => {
  test.beforeEach(async ({ page }) => {
    // Assuming a login utility is available
    await login(page, 'testuser', 'password123');
  });

  test('should update user profile', async ({ page }) => {
    await page.goto('https://your-app-url.com/profile');
    await page.fill('#email', 'newemail@example.com');
    await page.click('button[type="submit"]');
    await expect(page.locator('#success-message')).toHaveText('Profile updated');
  });

  test('should delete user account', async ({ page }) => {
    await page.goto('https://your-app-url.com/profile');
    await page.click('#delete-account');
    await page.click('button.confirm');
    await expect(page).toHaveURL('https://your-app-url.com/signup');
  });
});
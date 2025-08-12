import { test, expect } from '@playwright/test';

test.describe('Authentication', () => {
  test('should allow a user to sign up', async ({ page }) => {
    await page.goto('https://your-app-url.com/signup');
    await page.fill('#username', 'testuser');
    await page.fill('#email', 'testuser@example.com');
    await page.fill('#password', 'password123');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('https://your-app-url.com/dashboard');
  });

  test('should allow a user to log in', async ({ page }) => {
    await page.goto('https://your-app-url.com/login');
    await page.fill('#username', 'testuser');
    await page.fill('#password', 'password123');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('https://your-app-url.com/dashboard');
  });

  test('should not allow login with wrong password', async ({ page }) => {
    await page.goto('https://your-app-url.com/login');
    await page.fill('#username', 'testuser');
    await page.fill('#password', 'wrongpassword');
    await page.click('button[type="submit"]');
    await expect(page).toHaveText('Invalid credentials');
  });
});
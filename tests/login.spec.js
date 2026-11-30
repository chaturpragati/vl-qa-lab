const { test, expect, DEMO_USER } = require('../fixtures');

test('valid login reaches the dashboard', { tag: '@smoke' }, async ({ loginPage, page }) => {
  await loginPage.login(DEMO_USER.username, DEMO_USER.password);
  await expect(page).toHaveURL(/dashboard\.html/);
  await expect(page.getByTestId('page-title')).toHaveText('Fleet Dashboard');
});

test('wrong password shows an error and stays on login', async ({ loginPage, page }) => {
  await loginPage.login(DEMO_USER.username, 'wrong');
  await expect(loginPage.error).toHaveText('Invalid username or password');
  await expect(page).toHaveURL(/index\.html/);
});

test('empty form shows an error', async ({ loginPage }) => {
  await loginPage.signIn.click();
  await expect(loginPage.error).toBeVisible();
});

test('opening a protected page while logged out redirects to login', async ({ page }) => {
  await page.goto('/assets.html');
  await expect(page).toHaveURL(/index\.html/);
});

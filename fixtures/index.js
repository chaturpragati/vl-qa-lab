const base = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { AssetsPage } = require('../pages/AssetsPage');

const DEMO_USER = { username: 'demo.user', password: 'Password123!' };

const test = base.test.extend({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await use(loginPage);
  },

  // A page that is already signed in. The app keeps the login in sessionStorage,
  // so we set it before any page script runs. Faster than logging in through the UI each time.
  loggedInPage: async ({ page }, use) => {
    await page.addInitScript((user) => sessionStorage.setItem('vl_user', user), DEMO_USER.username);
    await use(page);
  },

  assetsPage: async ({ loggedInPage }, use) => {
    const assetsPage = new AssetsPage(loggedInPage);
    await assetsPage.open();
    await use(assetsPage);
  },
});

module.exports = { test, expect: base.expect, DEMO_USER };

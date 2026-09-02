import { test as base, expect } from '@playwright/test';
import { HomePage } from '../pageObjects/HomePage.js';
import { LoginPage } from '../pageObjects/LoginPage.js';

export const test = base.extend({
  loginPageObj: async ({ page }, use) => {
    const lp = new LoginPage(page);   // pass page directly, not wrapped in {page}
    await use(lp);
  },

  homePageObj: async ({ page }, use) => {
    const hp = new HomePage(page);    // pass page directly, not wrapped in {page}
    await use(hp);
  },
});

export { expect };

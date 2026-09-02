import { test, expect } from '../fixtures/fixtures.js';   // note: from YOUR fixtures file, not '@playwright/test'

test.describe('Login using fixtures', () => {
  test('navigate home and log in', async ({ homePageObj, loginPageObj, page }) => {
    // homePageObj and loginPageObj are already built for you —
    // no `new HomePage(page)` or `new LoginPage(page)` needed here.

    await homePageObj.navigate();
    await homePageObj.loginBtnClick();

    await loginPageObj.login('pavanol', 'test@123');

    // add your assertion here once you know what a successful
    // login looks like on demoblaze — e.g. checking for a
    // logout link or a welcome message becoming visible
  });
});

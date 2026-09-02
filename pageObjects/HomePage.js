export class HomePage {
  constructor(page) {
    this.page = page;

    this.loginButton = page.locator('#login2')
  }

  async navigate() {
    await this.page.goto("https://demoblaze.com/");
  }

  async loginBtnClick() {
    await this.loginButton.click();
  }
}
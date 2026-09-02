export class LoginPage {
  constructor(page) {
    this.page = page;

    this.loginButton = page.locator("button[onclick='logIn()']")
    this.username = page.locator('#loginusername');
    this.password = page.locator('#loginpassword');
  }

  async navigate() {
    await this.page.goto("https://demoblaze.com/");
  }

  async login(username, password) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginButton.click();
  }
}
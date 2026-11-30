class LoginPage {
  constructor(page) {
    this.page = page;
    this.username = page.getByTestId('username');
    this.password = page.getByTestId('password');
    this.signIn = page.getByTestId('login-button');
    this.error = page.getByTestId('login-error');
  }
  async open() { await this.page.goto('/index.html'); }
  async login(user, pass) {
    await this.username.fill(user);
    await this.password.fill(pass);
    await this.signIn.click();
  }
}
module.exports = { LoginPage };

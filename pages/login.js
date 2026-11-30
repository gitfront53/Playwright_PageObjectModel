exports.LoginPage = class LoginPage {
  constructor(page) {
    this.page = page;
    this.userName_textbox = page.getByRole("textbox", { name: "Username" });
    this.password_textbox = page.getByRole("textbox", { name: "Password" });
    this.login_button = page.getByRole("button", { name: " Login" });
  }

  async login(userName, password) {
    await this.userName_textbox.fill(userName);
    await this.password_textbox.fill(password);
    await this.login_button.click();
  }
  async gotoLoginPage() {
    await this.page.goto('https://the-internet.herokuapp.com/login');
  }
}

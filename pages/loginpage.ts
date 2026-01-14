
import { Page, Locator, expect } from "@playwright/test";

export class Loginpage {

  username_field: Locator;
  password_field: Locator;
  login_button: Locator;
  product_store: Locator;
  Login1 : Locator

  constructor(page: Page) {
    this.username_field = page.locator("#loginusername");
    this.password_field = page.locator("#loginpassword");
    this.login_button = page.locator("button[onclick='logIn()']");
    this.product_store = page.locator("#nava");
    this.Login1 = page.locator("//a[contains(@id,'login2')]")
  }

  async Login(username: string, password: string) {
    await this.Login1.click();
    await this.username_field.fill(username);
    await this.password_field.fill(password);
    await this.login_button.click();
    await expect(this.product_store).toBeVisible();
  }
}





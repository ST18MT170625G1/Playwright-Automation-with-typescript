import { Page, Locator, expect } from "@playwright/test";

export class ProductPage {

  private page: Page;
  SelectDevice: Locator;
  clickOnAddToCart: Locator;
  ClickOnCart : Locator
    TotalPrice:Locator
    ClickOnplaceOrder :Locator
  

  constructor(page: Page) {
    this.page = page;
    this.SelectDevice = page.locator("(//a[contains(@href,'prod.html?idp_=1')])[2]");
    this.clickOnAddToCart = page.locator("//a[text()='Add to cart']");
    this.ClickOnCart = page.locator("//a[.='Cart']")
    this.TotalPrice = page.locator("//h3[contains(@id,'totalp')]")
    this.ClickOnplaceOrder = page.locator("//button[.='Place Order']")
    
  }

  async addDeviceToCart() {

    await this.SelectDevice.click();
    await this.clickOnAddToCart.click();
    this.page.once('dialog', async (dialog) => {
      console.log(dialog.message()); // Product added.
      await dialog.accept();
    });
    await this.ClickOnCart.click();
    await this .ClickOnplaceOrder.click();
  }
}

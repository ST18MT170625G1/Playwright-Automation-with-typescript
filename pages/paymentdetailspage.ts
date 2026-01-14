// import {expect, Locator, Page} from'@playwright/test'

// export class Payment{
//     page :Page
//     name_field: Locator
//     country_field: Locator
//     city_field: Locator
//     card_field: Locator
//     month_field: Locator
//     year_field : Locator

//     constructor(page:Page){
//         this.page =page
//         this.name_field = page.locator("(//input[contains(@id,'name')])[3]")
//         this.country_field = page.locator("//input[contains(@id,'country')]")
//         this.city_field = page.locator("//input[contains(@id,'city')]")
//         this.card_field = page.locator("//input[contains(@id,'card')]")
//         this.month_field = page.getByLabel("Month:")
//         this.year_field = page.getByLabel("Year:")
//     }
//     async enterpaymentDetails(name : string, country: string, city: string, card : string, month: string,year:string){
//         await this.name_field.fill(name)
//         await this.country_field.fill(country)
//         await this.city_field.fill(city)
//         await this.card_field.fill(card)
//         await this.month_field.fill(month)
//         await this.year_field.fill(year)

//     }
// }

import { Locator, Page } from '@playwright/test';
import { readExcel } from '../utils/excelReader';
import path from 'path';

export class Payment {
  page: Page;
  name_field: Locator;
  country_field: Locator;
  city_field: Locator;
  card_field: Locator;
  month_field: Locator;
  year_field: Locator;

  constructor(page: Page) {
    this.page = page;
    this.name_field = page.locator("(//input[contains(@id,'name')])[3]");
    this.country_field = page.locator("//input[contains(@id,'country')]");
    this.city_field = page.locator("//input[contains(@id,'city')]");
    this.card_field = page.locator("//input[contains(@id,'card')]");
    this.month_field = page.getByLabel("Month:");
    this.year_field = page.getByLabel("Year:");
  }

  async enterPaymentDetailsFromExcel() {

    const excelPath = path.join(
      __dirname,
      '../test-data/Payment-data.xlsx'
    );

    const excelData: any = readExcel(excelPath, 'Sheet1');
    const pay = excelData[0]; // First row

    await this.name_field.fill(pay.name);
    await this.country_field.fill(pay.country);
    await this.city_field.fill(pay.city);
    await this.card_field.fill(pay.card.toString());
    await this.month_field.fill(pay.month.toString());
    await this.year_field.fill(pay.year.toString());
  }
}

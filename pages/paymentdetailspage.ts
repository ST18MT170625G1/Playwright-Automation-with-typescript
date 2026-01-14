import {expect, Locator, Page} from'@playwright/test'

export class Payment{
    page :Page
    name_field: Locator
    country_field: Locator
    city_field: Locator
    card_field: Locator
    month_field: Locator
    year_field : Locator

    constructor(page:Page){
        this.page =page
        this.name_field = page.locator("(//input[contains(@id,'name')])[3]")
        this.country_field = page.locator("//input[contains(@id,'country')]")
        this.city_field = page.locator("//input[contains(@id,'city')]")
        this.card_field = page.locator("//input[contains(@id,'card')]")
        this.month_field = page.getByLabel("Month:")
        this.year_field = page.getByLabel("Year:")
    }
    async enterpaymentDetails(name : string, country: string, city: string, card : string, month: string,year:string){
        await this.name_field.fill(name)
        await this.country_field.fill(country)
        await this.city_field.fill(city)
        await this.card_field.fill(card)
        await this.month_field.fill(month)
        await this.year_field.fill(year)

    }
}
import { Locator, Page } from "@playwright/test";

export default class USPSLookupZip {

    // fields / locators (property that we are going to use on the page)
    private streetField: Locator;
    private cityField: Locator;
    private stateField: Locator;
    private findButtonField: Locator;

    // constractor {getting the actual locaters)
    constructor (private page: Page) {
        this.streetField = page.getByRole('textbox', { name: '*Street Address' });
        this.cityField = page.getByRole('textbox', { name: 'City' });
        this.stateField = page.getByLabel('State', { exact: true });
        this.findButtonField = page.getByRole('button', { name: 'Find' });
    }

    // methods (micro - methods)
    async goto () {
        await this.page.goto('https://tools.usps.com/zip-code-lookup.htm?byaddress');
    }

    async fillStreetField(street: string) {
        await this.page.waitForTimeout(2000);
        await this.streetField.fill(street);
    }

    async fillRequiredFields(street: string, city: string, state: string) {
        await this.streetField.fill(street);
        await this.cityField.fill(city);
        await this.stateField.selectOption(state);
    }

    async clickFindButton () {
        await this.findButtonField.click();
    }
}
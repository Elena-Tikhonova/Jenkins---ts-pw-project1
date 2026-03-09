import {test, expect, Page} from '@playwright/test'
import USPSLookupZip from 'bdd/pages/USPSLookupZip'


test('USPS zip plus', async ({page}) => {
    await page.goto('https://tools.usps.com/zip-code-lookup.htm?byaddress');
    await page.getByRole('textbox', { name: '*Street Address' }).fill('4970 El Camino Real');
    await page.getByRole('textbox', { name: 'City' }).fill('Los Altos');
    await page.getByLabel('State', { exact: true }).selectOption('CA');
    await page.getByRole('button', { name: 'Find' }).click();
});


test('USPS zip plus oop', async ({ page}) => {
const lookupZip = new USPSLookupZip(page);
await lookupZip.goto();
await lookupZip.fillRequiredFields('4970 El Camino Real', 'Los Altos', 'CA');
await lookupZip.clickFindButton();
});
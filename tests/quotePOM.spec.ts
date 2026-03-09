import {test, expect, Page} from '@playwright/test'
import QuotePage from 'bdd/pages/QuotePage'
import QuoiteRegistered from 'bdd/pages/QuoteRegistered';

  test('Quote page', async ({ page }) => {
    await page.goto('https://skryabin.com/market/quote.html');
    await page.locator('input[name="username"]').fill('jdoe');
    await page.locator('input[name="username"]').press('Tab');
    await page.locator('input[name="email"]').fill('john.doe@example.com');
    await page.locator('input[name="email"]').press('Tab');
    await page.getByRole('textbox', { name: 'Password*', exact: true }).fill('welcome');
    await page.getByRole('textbox', { name: 'Password*', exact: true }).press('Tab');
    await page.getByRole('textbox', { name: 'Confirm Password*' }).fill('welcome');
    await page.getByRole('textbox', { name: 'Confirm Password*' }).press('Tab');
    await page.getByRole('textbox', { name: 'Name*' }).click();
    await page.getByRole('textbox', { name: 'First Name' }).fill('John');
    await page.getByRole('textbox', { name: 'Last Name' }).fill('Doe');
    await page.getByRole('button', { name: 'Save' }).click();
    await page.getByRole('checkbox', { name: 'I have read and accept' }).check();
    await page.getByRole('button', { name: 'Submit' }).click()

    await expect(page.locator('#quotePageResult .row')).toBeVisible();
    await expect(page.locator('#quotePageResult .row')).toContainText('Username jdoe');
  });


  test('Quote page with POP', async ({ page }) => {
      
      let quotePage = new QuotePage(page);
  
      await quotePage.goto();
      await quotePage.fillName('John', 'Doe');
      await quotePage.fillRequiredFields('jdoe', 'welcome', 'john.doe@example.com');
      await quotePage.fillPassword ('welcome');
      await quotePage.clickFindButton();

      let quoteRegistered = new QuoiteRegistered(page);
      await quoteRegistered.verifyFields();
  
  });
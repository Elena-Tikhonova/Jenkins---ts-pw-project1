import { test, expect } from '@playwright/test';
import CareersApplyPage from 'bdd/pages/CareersApplyPage';

test('careers new candidate general apply - codegen', async({page}) => {
  // candidate creates general application
  // verify candiate name and logged in status post application created
    
  // codegen
  await page.goto('https://skryabin-careers.herokuapp.com/new_candidate');
  await page.getByRole('textbox', { name: 'Enter First Name' }).fill('John');
  await page.getByRole('textbox', { name: 'Optional' }).fill('Richard');
  await page.getByRole('textbox', { name: 'Enter Last Name' }).fill('Doe');
  await page.getByRole('textbox', { name: 'Enter Email' }).fill('john437546836844@example.com');
  await page.getByRole('textbox', { name: 'Enter Password' }).fill('welcome');
  await page.getByRole('textbox', { name: 'Confirm Password' }).fill('welcome');
  await page.getByRole('textbox', { name: 'Enter detailed Summary' }).fill('Candidate summary');
  await page.getByRole('textbox', { name: 'Main st' }).fill('123 Main st');
  await page.getByRole('textbox', { name: 'City' }).fill('New York');
  await page.getByRole('combobox').selectOption('NY');
  await page.getByRole('textbox', { name: 'Zip code. Zip plus' }).fill('10100');
  await page.getByRole('button', { name: 'Submit' }).click();

  await expect(page.getByRole('button', { name: ' Logout' })).toBeVisible();
  await expect(page.getByRole('button', { name: ' My Jobs' })).toBeVisible();
  await expect(page.locator('#shuffle')).toContainText('John Richard Doe');
  await page.waitForTimeout(5000);

})


test('careers new candidate general apply POM', async({page}) => {
  // candidate creates general application
  // verify candiate name and logged in status post application created
    let applyPage = new CareersApplyPage(page);
    await applyPage.goto();
    await applyPage.fillAllFields('John', 'Doe', 'john534623462@example.com', 'welcome', 'John Doe summary', 'New York', 'NY', 'Richard', '123 Main st', '10100');
    await applyPage.submitForm();
    
})

 
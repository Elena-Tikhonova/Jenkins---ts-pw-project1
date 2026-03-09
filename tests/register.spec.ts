import {test, expect, Page} from '@playwright/test'

test ('register', async ({page}) => {

const timestamp = Date.now();
const email = 'testemail' + timestamp + '@yahoo.com';

await page.goto('https://nop-qa.portnov.com/register');
await expect(page.getByRole('heading', { name: 'Register' })).toBeVisible();
await page.getByRole('radio', { name: 'Male', exact: true }).check();
await page.getByRole('textbox', { name: 'First name:' }).fill('FirtsTest');
await page.getByRole('textbox', { name: 'Last name:' }).fill('LastTest');
await page.locator('select[name="DateOfBirthDay"]').selectOption('6');
await page.locator('select[name="DateOfBirthMonth"]').selectOption('7');
await page.locator('select[name="DateOfBirthYear"]').selectOption('2000');
await page.getByRole('textbox', { name: 'Email:' }).fill(email);
await page.getByRole('checkbox', { name: 'Newsletter:' }).uncheck();
await page.getByRole('textbox', { name: 'Password:', exact: true }).fill('12345@');
await page.getByRole('textbox', { name: 'Confirm password:' }).fill('12345@');
await page.getByRole('button', { name: 'Register' }).click();
await expect(page.getByRole('heading', { name: 'Register' })).toBeVisible();
await expect(page.getByText('Your registration completed')).toBeVisible();
await page.getByRole('link', { name: 'Continue' }).click();
await expect(page.getByRole('heading', { name: 'Welcome to our store' })).toBeVisible();

});
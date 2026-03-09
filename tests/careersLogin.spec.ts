import { test, expect } from '@playwright/test';
import CareersLoginPage from 'bdd/pages/CareersLoginPage';
import CareersSuccessLoginPage from 'bdd/pages/CareersSuccessLoginPage';

test ( 'Careers Log-in', async ({page}) => {
 await page.goto('https://skryabin-careers.herokuapp.com/login');
  await page.getByRole('textbox', { name: 'Please enter an Email' }).fill('student@example.com'); 
 await page.getByRole('textbox', { name: 'Please enter a Password' }).fill('welcome');
 await page.getByRole('button', { name: 'Submit' }).click();
 await expect(page.getByRole('link', { name: 'Student' })).toBeVisible();
 await expect(page.getByRole('button', { name: ' Logout' })).toBeVisible();
 
});

test ( 'Careers Log-in POM', async ({page}) => {
     let careersLogin = new CareersLoginPage(page);
     let careersSuccessLogin = new CareersSuccessLoginPage(page);
     await careersLogin.goto();
     await careersLogin.fillRequiredFields('student@example.com', 'welcome');
     await careersLogin.submitForm();
     await careersSuccessLogin.assertSuccessLogin();
});
import {test, Page} from '@playwright/test';
import { LoginPage } from 'bdd/pages/LoginPage';

test('Successful login test', async ({ page }) => {
    
    let loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('ts_test_user@example.com', '12345Abc');
    await loginPage.expectLoded();

});
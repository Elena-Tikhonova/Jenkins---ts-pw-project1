import {test, Page} from '@playwright/test';
import { RegisterPage } from "bdd/pages/RegisterPage";

test('Successful register test', async ({ page }) => {
    
    let registerPage = new RegisterPage(page);

    await registerPage.goto();
    await registerPage.login('FirtsTest', 'LastTest', '6', '7', '2000', 'testemail' + Date.now() + '@yahoo.com', '12345@', '12345@');
    await registerPage.expectRegistered();

});
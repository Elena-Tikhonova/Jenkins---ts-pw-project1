import {Locator, Page} from '@playwright/test'
export default class CareersLogin {
    // fields of the class
    private username: Locator;
    private password: Locator;
    private submitButton: Locator;
 
/*   await page.getByRole('textbox', { name: 'Please enter an Email' }).fill('student@example.com'); 
     await page.getByRole('textbox', { name: 'Please enter a Password' }).fill('welcome');
     await page.getByRole('button', { name: 'Submit' }).click();
     */

    // constuctor
    constructor(private page: Page) {
        this.username = page.getByRole('textbox', { name: 'Please enter an Email' })
        this.password = page.getByRole('textbox', { name: 'Please enter a Password' });
        this.submitButton = page.getByRole('button', { name: 'Submit' })
    }


    // methods
    async goto() {
        await this.page.goto('https://skryabin-careers.herokuapp.com/login');
    }
    async fillRequiredFields(username: string, password: string){
        await this.username.fill(username);
        await this.password.fill(password);
    }
  
    async submitForm() {
        await this.submitButton.click();
    }
}
 


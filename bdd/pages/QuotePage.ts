import { Locator, Page } from "@playwright/test";


export default class QuotePage {

    // fields / locators (property that we are going to use on the page)
    private nameField: Locator;
    private firstNameField: Locator;
    private lastNameField: Locator;
    private saveNameButton: Locator;
    private usernameField: Locator;
    private passwordField: Locator;
    private passwordConfirmField: Locator;
    private emailField: Locator;
    private acceptPrivacyPolicy: Locator;
    private submitButtonField: Locator;


    // constractor {getting the actual locaters)
    constructor (private page: Page) {
         this.nameField = page.getByRole('textbox', { name: 'Name*' });
         this.firstNameField = page.getByRole('textbox', { name: 'First Name' });
         this.lastNameField = page.getByRole('textbox', { name: 'Last Name' });
         this.saveNameButton = page.getByRole('button', { name: 'Save' });
         this.usernameField = page.locator('input[name="username"]');
         this.passwordField = page.getByRole('textbox', { name: 'Password*', exact: true });
         this.passwordConfirmField = page.getByRole('textbox', { name: 'Confirm Password*' });
         this.emailField = page.locator('input[name="email"]');
         this.acceptPrivacyPolicy = page.getByRole('checkbox', { name: 'I have read and accept' });
         this.submitButtonField = page.getByRole('button', { name: 'Submit' });
    }


    // methods
     async goto(){
            await this.page.goto('https://skryabin.com/market/quote.html');
        }
    
     async fillName(first: string, last: string) {
            await this.nameField.click();
            await this.firstNameField.fill(first);
            await this.lastNameField.fill(last);
            await this.saveNameButton.click();
        }

    async fillPassword (password: string){
        await this.passwordField.fill(password);
        await this.passwordField.press('Tab');
        await this.passwordConfirmField.fill(password);
        }

    async fillRequiredFields(username: string, password: string, email: string) {
        await this.usernameField.fill(username);
        await this.emailField.fill(email);
        await this.acceptPrivacyPolicy.check();
        }

    async clickFindButton () {
        await this.submitButtonField.click();
        }
    }

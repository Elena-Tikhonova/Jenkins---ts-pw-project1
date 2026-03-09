import {Locator, Page, expect} from '@playwright/test'
export default class CareersSuccessLogin {
    // fields of the class
    private studentLink: Locator;
    private logoutButton: Locator;
 
/*   await expect(page.getByRole('link', { name: 'Student' })).toBeVisible();
    await expect(page.getByRole('button', { name: ' Logout' })).toBeVisible();
     */

    // constuctor
    constructor(private page: Page) {
        this.studentLink = page.getByRole('link', { name: 'Student' });
        this.logoutButton = page.getByRole('button', { name: ' Logout' });
    }


    // methods
    async goto() {
        await this.page.goto('https://skryabin-careers.herokuapp.com/my_jobs');
    }
    async assertSuccessLogin (){
        await expect(this.studentLink).toBeVisible();
        await expect(this.logoutButton).toBeVisible();
    }
};
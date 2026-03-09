import { Locator, Page, expect } from '@playwright/test';

export default class QuoiteRegistered {

     // fields / locators
    private title : Locator;
    private userName : Locator;



    // constractor {getting the actual locaters)
    constructor (private page: Page){
      this.title = page.locator('.applicationResult');
      this.userName = page.locator('.ng-binding[name = "username"]');

}
   // methods
   async verifyFields (){
    await expect(this.title).toBeVisible();
    await expect(this.title).toContainText('Submitted Application');
    await expect(this.userName).toBeVisible();
    await expect(this.userName).toContainText('jdoe');
   }




}
import {expect, Locator, Page } from '@playwright/test'

export class LoginPage {
    readonly page: Page;
    readonly email: Locator;
    readonly password: Locator;
    readonly loginButton: Locator;

    constructor (page: Page){
        this.page = page;
        this.email = page.locator('#Email');
        this.password = page.locator('#Password');
        this.loginButton = page.locator('button.login-button');
    }


    async goto(){
        await this.page.goto('https://nop-qa.portnov.com/login');
    }

    async login(em: string, pas: string){
        await this.email.fill(em);
        await this.password.fill(pas);
        await this.loginButton.click();
    }

    async expectLoded(){
        await expect(this.page.locator('.ico-logout')).toBeVisible();
    }


};
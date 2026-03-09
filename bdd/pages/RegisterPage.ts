import {expect, Locator, Page } from '@playwright/test'

export class RegisterPage {
    readonly page: Page;
    readonly radio: Locator;
    readonly firstName: Locator;
    readonly lastName: Locator;
    readonly dayOB: Locator;
    readonly monthOB: Locator;
    readonly yearOB: Locator;
    readonly email: Locator;
    readonly password: Locator;
    readonly confirmPassword: Locator;
    readonly registerButton: Locator;

    constructor (page: Page){
        this.page = page;
        this.radio = page.locator('#gender-male');
        this.firstName = page.locator('#FirstName');
        this.lastName = page.locator('#LastName');
        this.dayOB = page.locator('select[name="DateOfBirthDay"]');
        this.monthOB = page.locator('select[name="DateOfBirthMonth"]');
        this.yearOB = page.locator('select[name="DateOfBirthYear"]');
        this.email = page.locator('#Email');
        this.password = page.locator('#Password');
        this.confirmPassword = page.locator('#ConfirmPassword');
        this.registerButton = page.locator('#register-button');
    };


    async goto(){
        await this.page.goto('https://nop-qa.portnov.com/register');
        await expect(this.page.getByRole('heading', { name: 'Register' })).toBeVisible();
    };


    async login(fname: string, lname: string, dOB: string, mOB: string, yOB: string, em: string, pas: string, cpas:string){
        await this.radio.check();
        await this.firstName.fill(fname);
        await this.lastName.fill(lname);
        await this.dayOB.selectOption(dOB);
        await this.monthOB.selectOption(mOB);
        await this.yearOB.selectOption(yOB);
        await this.email.fill(em);
        await this.password.fill(pas);
        await this.confirmPassword.fill(cpas)
        await this.registerButton.click();
    };


    async expectRegistered(){
        await expect(this.page.getByRole('heading', { name: 'Register' })).toBeVisible();
        await expect(this.page.getByText('Your registration completed')).toBeVisible();
        await this.page.getByRole('link', { name: 'Continue' }).click();
        await expect(this.page.getByRole('heading', { name: 'Welcome to our store' })).toBeVisible();
    };

};
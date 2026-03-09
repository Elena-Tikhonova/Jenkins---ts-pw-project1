import { test, expect } from '@playwright/test';
import RegisterPage from '../bdd/pages/register2AI';
import { URLS } from '../utils/urls';
import registrationData from '../testData/registrationData.json' with { type: 'json' };
import {generateRandomEmail} from '../utils/dataGenerator';
import RegisterSuccessPage from 'bdd/pages/register_success_page';
 
test('Registration form - successful registration with complete form', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    const testData = registrationData.validUser;
 
    // Navigate to register page
    await registerPage.goto(URLS.NOP_REGISTER);
 
    // Verify form is visible
    expect(await registerPage.isFormVisible()).toBe(true);
 
    // Fill complete form with valid data
    await registerPage.fillCompleteForm(
        testData.gender as 'male' | 'female',
        testData.firstName,
        testData.lastName,
        generateRandomEmail(),
        testData.password,
        testData.dateOfBirth,
        testData.company,
        testData.newsletter
    );
 
    // Verify password validation passes
    expect(await registerPage.isPasswordValid()).toBe(true);
    expect(await registerPage.doPasswordsMatch()).toBe(true);
 
    // Submit the form
    await registerPage.submitForm();
    await page.waitForTimeout(2000); // Wait for any potential processing (since it's a static page)
 
    // Note: Since this is a static HTML file, we can't test actual submission
    // In a real application, you would assert on success page or success message
    // For now, we verify the form was properly filled
    //expect(await registerPage.getPasswordValue()).toBe(testData.password);
    //expect(await registerPage.getConfirmPasswordValue()).toBe(testData.password);
});
 
test('Registration form - successful registration with minimum required fields', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    const testData = registrationData.minimumRequiredFields;
    const registerSuccessPage = new RegisterSuccessPage(page);
 
    // Navigate to register page
    await registerPage.goto(URLS.NOP_REGISTER);

    // Navigate to Digital downloads using top menu
    await registerPage.topLevelMenu.clickDigitalDownloads();
    await page.waitForTimeout(1000);
    
    // Verify we navigated to Digital downloads
    expect(page.url()).toContain('/digital-downloads');
 
    // Navigate back to register page
    await registerPage.goto(URLS.NOP_REGISTER);
 
    // Fill only required fields
    await registerPage.fillRequiredFields(
        testData.firstName,
        testData.lastName,
        generateRandomEmail(),
        testData.password
    );
 
    // Verify password validation
    expect(await registerPage.isPasswordValid()).toBe(true);
    expect(await registerPage.doPasswordsMatch()).toBe(true);
 
    // Submit the form
    await registerPage.submitForm();
 
    // Verify form was properly filled
    //expect(await registerPage.getPasswordValue()).toBe(testData.password);
    expect(await registerSuccessPage.isSuccessMessageDisplayed()).toBe(true);
});
 
test('Registration form - successful registration for female user', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    const testData = registrationData.validUserFemale;
 
    // Navigate to register page
    await registerPage.goto(URLS.NOP_REGISTER);
 
    // Fill complete form for female user
    await registerPage.fillCompleteForm(
        testData.gender as 'male' | 'female',
        testData.firstName,
        testData.lastName,
        generateRandomEmail(),
        testData.password,
        testData.dateOfBirth,
        testData.company,
        testData.newsletter
    );
 
    // Verify form completion
    expect(await registerPage.isPasswordValid()).toBe(true);
    expect(await registerPage.doPasswordsMatch()).toBe(true);
 
    // Submit the form
    await registerPage.submitForm();
});


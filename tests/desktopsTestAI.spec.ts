import { test, expect } from '@playwright/test';
import { URLS } from '../utils/urls';
import { DesktopPage } from 'bdd/pages/DesktopsPageAI';

 
test('Desktop validation', async ({ page }) => {
    const desktopPage = new DesktopPage(page);
 
    // Navigate to register page
    await desktopPage.goto(URLS.NOP_DESKTOPS);
    // verify breadcrumbs and products are visible
    await desktopPage.validatePageElements();
});
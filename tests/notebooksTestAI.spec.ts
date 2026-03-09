import { test, expect } from '@playwright/test';
import { URLS } from '../utils/urls';
import { NotebookPage } from '../bdd/pages/NotebooskPageAI';


 
test('Desktop validation', async ({ page }) => {
    const notebookPage = new NotebookPage(page);
 
    // Navigate to notebook page
    await notebookPage.goto(URLS.NOP_NOTEBOOKS);
    // verify breadcrumbs and products are visible
    await notebookPage.validatePageElements();
});
 
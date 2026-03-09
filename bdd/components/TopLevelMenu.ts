import { Locator, Page } from "@playwright/test";

export default class TopLevelMenu {
    // Main menu locators
    private topMenu: Locator;
    private computersLink: Locator;
    private electronicsLink: Locator;
    private apparelLink: Locator;
    private digitalDownloadsLink: Locator;
    private booksLink: Locator;
    private jewelryLink: Locator;
    private giftCardsLink: Locator;

    // Submenu locators
    private computersSublist: Locator;
    private desktopsLink: Locator;
    private notebooksLink: Locator;
    private softwareLink: Locator;

    private electronicsSublist: Locator;
    private cameraPhotoLink: Locator;
    private cellPhonesLink: Locator;
    private othersLink: Locator;

    private apparelSublist: Locator;
    private shoesLink: Locator;
    private clothingLink: Locator;
    private accessoriesLink: Locator;

    // Constructor
    constructor(private page: Page) {
        this.topMenu = page.locator(".top-menu.notmobile");

        // Main menu links
        this.computersLink = this.topMenu.locator('a:has-text("Computers")').first();
        this.electronicsLink = this.topMenu.locator('a:has-text("Electronics")').first();
        this.apparelLink = this.topMenu.locator('a:has-text("Apparel")').first();
        this.digitalDownloadsLink = this.topMenu.locator('a:has-text("Digital downloads")');
        this.booksLink = this.topMenu.locator('a:has-text("Books")');
        this.jewelryLink = this.topMenu.locator('a:has-text("Jewelry")');
        this.giftCardsLink = this.topMenu.locator('a:has-text("Gift Cards")');

        // Computers submenu
        this.computersSublist = this.topMenu.locator("li").filter({ has: this.computersLink }).locator(".sublist");
        this.desktopsLink = this.computersSublist.locator('a:has-text("Desktops")');
        this.notebooksLink = this.computersSublist.locator('a:has-text("Notebooks")');
        this.softwareLink = this.computersSublist.locator('a:has-text("Software")');

        // Electronics submenu
        this.electronicsSublist = this.topMenu.locator("li").filter({ has: this.electronicsLink }).locator(".sublist");
        this.cameraPhotoLink = this.electronicsSublist.locator('a:has-text("Camera & photo")');
        this.cellPhonesLink = this.electronicsSublist.locator('a:has-text("Cell phones")');
        this.othersLink = this.electronicsSublist.locator('a:has-text("Others")');

        // Apparel submenu
        this.apparelSublist = this.topMenu.locator("li").filter({ has: this.apparelLink }).locator(".sublist");
        this.shoesLink = this.apparelSublist.locator('a:has-text("Shoes")');
        this.clothingLink = this.apparelSublist.locator('a:has-text("Clothing")');
        this.accessoriesLink = this.apparelSublist.locator('a:has-text("Accessories")');
    }

    // Methods for main menu interactions
    async clickComputers() {
        await this.computersLink.click();
    }

    async clickElectronics() {
        await this.electronicsLink.click();
    }

    async clickApparel() {
        await this.apparelLink.click();
    }

    async clickDigitalDownloads() {
        await this.digitalDownloadsLink.click();
    }

    async clickBooks() {
        await this.booksLink.click();
    }

    async clickJewelry() {
        await this.jewelryLink.click();
    }

    async clickGiftCards() {
        await this.giftCardsLink.click();
    }

    // Methods for Computers submenu
    async clickDesktops() {
        await this.desktopsLink.click();
    }

    async clickNotebooks() {
        await this.notebooksLink.click();
    }

    async clickSoftware() {
        await this.softwareLink.click();
    }

    // Methods for Electronics submenu
    async clickCameraPhoto() {
        await this.cameraPhotoLink.click();
    }

    async clickCellPhones() {
        await this.cellPhonesLink.click();
    }

    async clickElectronicsOthers() {
        await this.othersLink.click();
    }

    // Methods for Apparel submenu
    async clickShoes() {
        await this.shoesLink.click();
    }

    async clickClothing() {
        await this.clothingLink.click();
    }

    async clickAccessories() {
        await this.accessoriesLink.click();
    }

    // Visibility checks
    async isMenuVisible(): Promise<boolean> {
        return await this.topMenu.isVisible();
    }

    async isComputersSublistVisible(): Promise<boolean> {
        return await this.computersSublist.isVisible();
    }

    async isElectronicsSublistVisible(): Promise<boolean> {
        return await this.electronicsSublist.isVisible();
    }

    async isApparelSublistVisible(): Promise<boolean> {
        return await this.apparelSublist.isVisible();
    }
}

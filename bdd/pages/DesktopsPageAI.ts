import { Page, Locator, expect } from '@playwright/test';

export class DesktopPage {
    readonly page: Page;

    // Header & Navigation Elements
    readonly registerLink: Locator;
    readonly loginLink: Locator;
    readonly wishlistLink: Locator;
    readonly cartLink: Locator;
    readonly searchInput: Locator;
    readonly searchButton: Locator;

    // Page Elements
    readonly pageTitle: Locator;
    readonly breadcrumb: Locator;

    // View Mode & Sorting
    readonly gridViewButton: Locator;
    readonly listViewButton: Locator;
    readonly sortByDropdown: Locator;
    readonly pageSizeDropdown: Locator;

    // Filters
    readonly priceRangeSlider: Locator;
    readonly priceFromSpan: Locator;
    readonly priceToSpan: Locator;

    // Category Navigation
    readonly categoryNavigation: Locator;
    readonly desktopsCategory: Locator;

    // Manufacturer Navigation
    readonly manufacturerNavigation: Locator;

    // Product Elements
    readonly productItems: Locator;
    readonly productGrid: Locator;
    readonly productContainer: Locator;



    constructor(page: Page) {
        this.page = page;

        // Header Elements
        this.registerLink = page.locator('a.ico-register');
        this.loginLink = page.locator('a.ico-login');
        this.wishlistLink = page.locator('a.ico-wishlist');
        this.cartLink = page.locator('a.ico-cart');
        this.searchInput = page.locator('#small-searchterms');
        this.searchButton = page.locator('button.search-box-button');

        // Page Elements
        this.pageTitle = page.locator('.page-title h1');
        this.breadcrumb = page.locator('.breadcrumb');

        // View Mode & Sorting
        this.gridViewButton = page.locator('[data-viewmode="grid"]');
        this.listViewButton = page.locator('[data-viewmode="list"]');
        this.sortByDropdown = page.locator('#products-orderby');
        this.pageSizeDropdown = page.locator('#products-pagesize');

        // Filters
        this.priceRangeSlider = page.locator('#price-range-slider');
        this.priceFromSpan = page.locator('.selected-price-range .from');
        this.priceToSpan = page.locator('.selected-price-range .to');

        // Category Navigation
        this.categoryNavigation = page.locator('.block-category-navigation');
        this.desktopsCategory = page.locator('a[href="/desktops"]');

        // Manufacturer Navigation
        this.manufacturerNavigation = page.locator('.block-manufacturer-navigation');

        // Product Elements
        this.productItems = page.locator('.product-item');
        this.productGrid = page.locator('.product-grid');
        this.productContainer = page.locator('.products-container');
    }

    // Navigation Methods
    async goto(url: string) {
        await this.page.goto(url);
        await this.pageTitle.waitFor({ state: 'visible' });
    }

    async goToCart() {
        await this.cartLink.click();
    }

    async goToWishlist() {
        await this.wishlistLink.click();
    }

    async goToLogin() {
        await this.loginLink.click();
    }

    async goToRegister() {
        await this.registerLink.click();
    }

    // Search Methods
    async search(searchTerm: string) {
        await this.searchInput.fill(searchTerm);
        await this.searchButton.click();
    }

    // View Mode Methods
    async switchToGridView() {
        await this.gridViewButton.click();
    }

    async switchToListView() {
        await this.listViewButton.click();
    }

    async isGridViewSelected(): Promise<boolean> {
        return await this.gridViewButton.evaluate((el) =>
            el.classList.contains('selected')
        );
    }

    async isListViewSelected(): Promise<boolean> {
        return await this.listViewButton.evaluate((el) =>
            el.classList.contains('selected')
        );
    }

    // Sorting Methods
    async sortBy(sortOption: 'position' | 'name-asc' | 'name-desc' | 'price-asc' | 'price-desc' | 'newest') {
        const sortValues: Record<string, string> = {
            'position': '0',
            'name-asc': '5',
            'name-desc': '6',
            'price-asc': '10',
            'price-desc': '11',
            'newest': '15'
        };
        await this.sortByDropdown.selectOption(sortValues[sortOption]);
    }

    async getCurrentSortOption(): Promise<string> {
        return await this.sortByDropdown.inputValue();
    }

    // Page Size Methods
    async setPageSize(size: '3' | '6' | '9') {
        await this.pageSizeDropdown.selectOption(size);
    }

    async getCurrentPageSize(): Promise<string> {
        return await this.pageSizeDropdown.inputValue();
    }

    // Price Filter Methods
    async setPriceRange(minPrice: number, maxPrice: number) {
        const slider = this.priceRangeSlider;
        const handle = slider.locator('.ui-slider-handle').first();
        
        // Get slider bounds
        const sliderBound = await slider.boundingBox();
        if (!sliderBound) throw new Error('Slider not found');

        // Calculate positions for min and max values
        const sliderWidth = sliderBound.width;
        const minHandle = slider.locator('.ui-slider-handle').first();
        const maxHandle = slider.locator('.ui-slider-handle').nth(1);

        // Move min slider
        await minHandle.dragTo(maxHandle, {
            sourcePosition: { x: 0, y: 0 },
            targetPosition: { x: (minPrice / 10000) * sliderWidth - (minPrice / 10000) * sliderWidth, y: 0 }
        });

        // Move max slider
        await maxHandle.dragTo(minHandle, {
            sourcePosition: { x: 0, y: 0 },
            targetPosition: { x: (maxPrice / 10000) * sliderWidth, y: 0 }
        });
    }

    async getPriceRange(): Promise<{ from: string; to: string }> {
        const from = await this.priceFromSpan.textContent();
        const to = await this.priceToSpan.textContent();
        return { from: from || '', to: to || '' };
    }

    // Product Methods
    async getProductCount(): Promise<number> {
        return await this.productItems.count();
    }

    async getProductTitles(): Promise<string[]> {
        const titles = await this.productItems.locator('.product-title a').allTextContents();
        return titles;
    }

    async getProductPrices(): Promise<string[]> {
        const prices = await this.productItems.locator('.price.actual-price').allTextContents();
        return prices;
    }

    async addProductToCart(productIndex: number) {
        const addToCartButton = this.productItems.nth(productIndex).locator('button.product-box-add-to-cart-button');
        await addToCartButton.click();
    }

    async addProductToWishlist(productIndex: number) {
        const addToWishlistButton = this.productItems.nth(productIndex).locator('button.add-to-wishlist-button');
        await addToWishlistButton.click();
    }

    async addProductToCompare(productIndex: number) {
        const addToCompareButton = this.productItems.nth(productIndex).locator('button.add-to-compare-list-button');
        await addToCompareButton.click();
    }

    async clickProductTitle(productIndex: number) {
        const productLink = this.productItems.nth(productIndex).locator('.product-title a');
        await productLink.click();
    }

    async getProductByTitle(title: string): Promise<Locator | null> {
        const product = this.page.locator(`.product-item:has-text("${title}")`);
        const count = await product.count();
        return count > 0 ? product : null;
    }

    // Product Rating Methods
    async getProductRating(productIndex: number): Promise<string> {
        const ratingBox = this.productItems.nth(productIndex).locator('.product-rating-box');
        return await ratingBox.getAttribute('title') || '';
    }

    async getProductDescription(productIndex: number): Promise<string> {
        const description = this.productItems.nth(productIndex).locator('.description');
        return await description.textContent() || '';
    }

    // Category Navigation
    async navigateToCategory(categoryName: string) {
        const categoryLink = this.categoryNavigation.locator(`a:has-text("${categoryName}")`);
        await categoryLink.click();
    }

    async getActiveCategory(): Promise<string> {
        const activeCategory = this.categoryNavigation.locator('a.active');
        return await activeCategory.textContent() || '';
    }

    // Manufacturer Navigation
    async selectManufacturer(manufacturer: string) {
        const manufacturerLink = this.manufacturerNavigation.locator(`a:has-text("${manufacturer}")`);
        await manufacturerLink.click();
    }

    // Assertions/Expectations
    async validatePageElements() {
        // Validate breadcrumbs visibility
        await expect(this.breadcrumb).toBeVisible();
        
        // Validate page title (h1) visibility
        await expect(this.pageTitle).toBeVisible();
        
        // Validate at least 1 product item is visible
        const productCount = await this.getProductCount();
        expect(productCount).toBeGreaterThanOrEqual(1);
    }

    async expectPageLoaded() {
        await expect(this.pageTitle).toBeVisible();
        await expect(this.productGrid).toBeVisible();
    }

    async expectProductsVisible(count: number) {
        const products = await this.getProductCount();
        expect(products).toBeGreaterThanOrEqual(count);
    }

    async expectProductTitlesVisible() {
        const titles = await this.getProductTitles();
        expect(titles.length).toBeGreaterThan(0);
    }

    async expectSortDropdownVisible() {
        await expect(this.sortByDropdown).toBeVisible();
    }

    async expectPageSizeDropdownVisible() {
        await expect(this.pageSizeDropdown).toBeVisible();
    }

    async expectBreadcrumbVisible() {
        await expect(this.breadcrumb).toBeVisible();
    }

    async expectCartQuantity(quantity: string) {
        const cartQty = this.page.locator('.cart-qty');
        await expect(cartQty).toContainText(quantity);
    }
}

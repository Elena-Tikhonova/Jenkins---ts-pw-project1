import { Locator, Page } from "@playwright/test";
// HW #27  Create a component for footer and test navigation
export default class Footer {
    // Footer sections
    private footer: Locator;
    
    // Information section
    private informationSection: Locator;
    private sitemapLink: Locator;
    private shippingReturnsLink: Locator;
    private privacyNoticeLink: Locator;
    private conditionsOfUseLink: Locator;
    private aboutUsLink: Locator;
    private contactUsLink: Locator;
    
    // Customer Service section
    private customerServiceSection: Locator;
    private searchLink: Locator;
    private newsLink: Locator;
    private blogLink: Locator;
    private recentlyViewedLink: Locator;
    private compareProductsLink: Locator;
    private newProductsLink: Locator;
    
    // My Account section
    private myAccountSection: Locator;
    private myAccountLink: Locator;
    private ordersLink: Locator;
    private addressesLink: Locator;
    private shoppingCartLink: Locator;
    private wishlistLink: Locator;
    private vendorApplyLink: Locator;
    
    // Follow us section
    private facebookLink: Locator;
    private twitterLink: Locator;
    private rssLink: Locator;
    private youtubeLink: Locator;
    
    // Newsletter section
    private newsletterEmailInput: Locator;
    private newsletterSubscribeButton: Locator;

    constructor(private page: Page) {
        this.footer = page.locator(".footer");
        
        // Information section
        this.informationSection = this.footer.locator(".footer-block.information");
        this.sitemapLink = this.informationSection.locator('a:has-text("Sitemap")');
        this.shippingReturnsLink = this.informationSection.locator('a:has-text("Shipping & returns")');
        this.privacyNoticeLink = this.informationSection.locator('a:has-text("Privacy notice")');
        this.conditionsOfUseLink = this.informationSection.locator('a:has-text("Conditions of Use")');
        this.aboutUsLink = this.informationSection.locator('a:has-text("About us")');
        this.contactUsLink = this.informationSection.locator('a:has-text("Contact us")');
        
        // Customer Service section
        this.customerServiceSection = this.footer.locator(".footer-block.customer-service");
        this.searchLink = this.customerServiceSection.locator('a:has-text("Search")');
        this.newsLink = this.customerServiceSection.locator('a:has-text("News")');
        this.blogLink = this.customerServiceSection.locator('a:has-text("Blog")');
        this.recentlyViewedLink = this.customerServiceSection.locator('a:has-text("Recently viewed products")');
        this.compareProductsLink = this.customerServiceSection.locator('a:has-text("Compare products list")');
        this.newProductsLink = this.customerServiceSection.locator('a:has-text("New products")');
        
        // My Account section
        this.myAccountSection = this.footer.locator(".footer-block.my-account");
        this.myAccountLink = this.myAccountSection.locator('a:has-text("My account")');
        this.ordersLink = this.myAccountSection.locator('a:has-text("Orders")');
        this.addressesLink = this.myAccountSection.locator('a:has-text("Addresses")');
        this.shoppingCartLink = this.myAccountSection.locator('a:has-text("Shopping cart")');
        this.wishlistLink = this.myAccountSection.locator('a:has-text("Wishlist")');
        this.vendorApplyLink = this.myAccountSection.locator('a:has-text("Apply for vendor account")');
        
        // Follow us section (social links)
        this.facebookLink = this.footer.locator('a[href*="facebook"]');
        this.twitterLink = this.footer.locator('a[href*="twitter"]');
        this.rssLink = this.footer.locator('a[href*="rss"]');
        this.youtubeLink = this.footer.locator('a[href*="youtube"]');
        
        // Newsletter section
        this.newsletterEmailInput = this.footer.locator("#newsletter-email");
        this.newsletterSubscribeButton = this.footer.locator("#newsletter-subscribe-button");
    }

    // Information section methods
    async clickSitemap() {
        await this.sitemapLink.click();
    }

    async clickShippingReturns() {
        await this.shippingReturnsLink.click();
    }

    async clickPrivacyNotice() {
        await this.privacyNoticeLink.click();
    }

    async clickConditionsOfUse() {
        await this.conditionsOfUseLink.click();
    }

    async clickAboutUs() {
        await this.aboutUsLink.click();
    }

    async clickContactUs() {
        await this.contactUsLink.click();
    }

    // Customer Service section methods
    async clickSearch() {
        await this.searchLink.click();
    }

    async clickNews() {
        await this.newsLink.click();
    }

    async clickBlog() {
        await this.blogLink.click();
    }

    async clickRecentlyViewed() {
        await this.recentlyViewedLink.click();
    }

    async clickCompareProducts() {
        await this.compareProductsLink.click();
    }

    async clickNewProducts() {
        await this.newProductsLink.click();
    }

    // My Account section methods
    async clickMyAccount() {
        await this.myAccountLink.click();
    }

    async clickOrders() {
        await this.ordersLink.click();
    }

    async clickAddresses() {
        await this.addressesLink.click();
    }

    async clickShoppingCart() {
        await this.shoppingCartLink.click();
    }

    async clickWishlist() {
        await this.wishlistLink.click();
    }

    async clickVendorApply() {
        await this.vendorApplyLink.click();
    }

    // Social links methods
    async clickFacebook() {
        const [popup] = await Promise.all([
            this.page.waitForEvent('popup'),
            this.facebookLink.click()
        ]);
        return popup;
    }

    async clickTwitter() {
        const [popup] = await Promise.all([
            this.page.waitForEvent('popup'),
            this.twitterLink.click()
        ]);
        return popup;
    }

    async clickRss() {
        await this.rssLink.click();
    }

    async clickYoutube() {
        const [popup] = await Promise.all([
            this.page.waitForEvent('popup'),
            this.youtubeLink.click()
        ]);
        return popup;
    }

    // Newsletter methods
    async subscribeNewsletter(email: string) {
        await this.newsletterEmailInput.fill(email);
        await this.newsletterSubscribeButton.click();
    }

    async getNewsletterEmail() {
        return await this.newsletterEmailInput.inputValue();
    }

    // Helper method to check if footer is visible
    async isFooterVisible() {
        return await this.footer.isVisible();
    }

    // Helper method to get link href
    async getLinkHref(link: Locator) {
        return await link.getAttribute("href");
    }

    // Helper method to get information link href
    async getSitemapHref() {
        return await this.getLinkHref(this.sitemapLink);
    }

    async getContactUsHref() {
        return await this.getLinkHref(this.contactUsLink);
    }

    async getAboutUsHref() {
        return await this.getLinkHref(this.aboutUsLink);
    }

    async getPrivacyNoticeHref() {
        return await this.getLinkHref(this.privacyNoticeLink);
    }
}

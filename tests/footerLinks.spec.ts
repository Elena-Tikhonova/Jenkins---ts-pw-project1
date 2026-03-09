import { test, expect } from '@playwright/test';
import RegisterPage from '../bdd/pages/register2AI';
import { URLS } from '../utils/urls';

// HW #27  Create a component for footer and test navigation
test.describe('Footer Links Navigation', () => {
    let registerPage: RegisterPage;

    test.beforeEach(async ({ page }) => {
        registerPage = new RegisterPage(page);
        // Navigate to register page to access footer
        await registerPage.goto(URLS.NOP_REGISTER);
        // Verify footer is visible
        expect(await registerPage.footer.isFooterVisible()).toBe(true);
    });

    test.describe('Information Section Links', () => {
        test('should navigate to Sitemap page when clicking Sitemap link', async ({ page }) => {
            await registerPage.footer.clickSitemap();
            
            // Wait for navigation and verify URL
            await page.waitForURL(/sitemap/, { timeout: 5000 });
            expect(page.url()).toContain('sitemap');
        });

        test('should navigate to Privacy Notice page when clicking Privacy Notice link', async ({ page }) => {
            await registerPage.footer.clickPrivacyNotice();
            
            // Wait for navigation and verify URL
            await page.waitForURL(/privacy-notice/, { timeout: 5000 });
            expect(page.url()).toContain('privacy-notice');
        });

        test('should navigate to Conditions of Use page when clicking Conditions of Use link', async ({ page }) => {
            await registerPage.footer.clickConditionsOfUse();
            
            // Wait for navigation and verify URL
            await page.waitForURL(/conditions-of-use/, { timeout: 5000 });
            expect(page.url()).toContain('conditions-of-use');
        });

        test('should navigate to About Us page when clicking About Us link', async ({ page }) => {
            await registerPage.footer.clickAboutUs();
            
            // Wait for navigation and verify URL
            await page.waitForURL(/about-us/, { timeout: 5000 });
            expect(page.url()).toContain('about-us');
        });

        test('should navigate to Contact Us page when clicking Contact Us link', async ({ page }) => {
            await registerPage.footer.clickContactUs();
            
            // Wait for navigation and verify URL
            await page.waitForURL(/contactus/, { timeout: 5000 });
            expect(page.url()).toContain('contactus');
        });

        test('should navigate to Shipping & Returns page when clicking Shipping & Returns link', async ({ page }) => {
            await registerPage.footer.clickShippingReturns();
            
            // Wait for navigation and verify URL
            await page.waitForURL(/shipping-returns/, { timeout: 5000 });
            expect(page.url()).toContain('shipping-returns');
        });
    });

    test.describe('Customer Service Section Links', () => {
        test('should navigate to Search page when clicking Search link', async ({ page }) => {
            await registerPage.footer.clickSearch();
            
            // Wait for navigation and verify URL
            await page.waitForURL(/search/, { timeout: 5000 });
            expect(page.url()).toContain('search');
        });

        test('should navigate to News page when clicking News link', async ({ page }) => {
            await registerPage.footer.clickNews();
            
            // Wait for navigation and verify URL
            await page.waitForURL(/news/, { timeout: 5000 });
            expect(page.url()).toContain('news');
        });

        test('should navigate to Blog page when clicking Blog link', async ({ page }) => {
            await registerPage.footer.clickBlog();
            
            // Wait for navigation and verify URL
            await page.waitForURL(/blog/, { timeout: 5000 });
            expect(page.url()).toContain('blog');
        });

        test('should navigate to Recently Viewed Products page when clicking Recently Viewed link', async ({ page }) => {
            await registerPage.footer.clickRecentlyViewed();
            
            // Wait for navigation and verify URL
            await page.waitForURL(/recentlyviewedproducts/, { timeout: 5000 });
            expect(page.url()).toContain('recentlyviewedproducts');
        });

        test('should navigate to Compare Products page when clicking Compare Products link', async ({ page }) => {
            await registerPage.footer.clickCompareProducts();
            
            // Wait for navigation and verify URL
            await page.waitForURL(/compareproducts/, { timeout: 5000 });
            expect(page.url()).toContain('compareproducts');
        });

        test('should navigate to New Products page when clicking New Products link', async ({ page }) => {
            await registerPage.footer.clickNewProducts();
            
            // Wait for navigation and verify URL
            await page.waitForURL(/newproducts/, { timeout: 5000 });
            expect(page.url()).toContain('newproducts');
        });
    });

    test.describe('My Account Section Links', () => {
        test('should redirect to login page when clicking My Account link (unauthenticated)', async ({ page }) => {
            await registerPage.footer.clickMyAccount();
            
            // Wait for navigation and verify redirects to login with ReturnUrl
            await page.waitForURL(/login/, { timeout: 5000 });
            expect(page.url()).toContain('/login');
            expect(page.url()).toContain('ReturnUrl=%2Fcustomer%2Finfo');
        });

        test('should redirect to login page when clicking Orders link (unauthenticated)', async ({ page }) => {
            await registerPage.footer.clickOrders();
            
            // Wait for navigation and verify redirects to login with ReturnUrl
            await page.waitForURL(/login/, { timeout: 5000 });
            expect(page.url()).toContain('/login');
            expect(page.url()).toContain('ReturnUrl=%2Forder%2Fhistory');
        });

        test('should redirect to login page when clicking Addresses link (unauthenticated)', async ({ page }) => {
            await registerPage.footer.clickAddresses();
            
            // Wait for navigation and verify redirects to login with ReturnUrl
            await page.waitForURL(/login/, { timeout: 5000 });
            expect(page.url()).toContain('/login');
            expect(page.url()).toContain('ReturnUrl=%2Fcustomer%2Faddresses');
        });

        test('should navigate to Shopping Cart page when clicking Shopping Cart link', async ({ page }) => {
            await registerPage.footer.clickShoppingCart();
            
            // Wait for navigation and verify URL
            await page.waitForURL(/cart/, { timeout: 5000 });
            expect(page.url()).toContain('cart');
        });

        test('should navigate to Wishlist page when clicking Wishlist link', async ({ page }) => {
            await registerPage.footer.clickWishlist();
            
            // Wait for navigation and verify URL
            await page.waitForURL(/wishlist/, { timeout: 5000 });
            expect(page.url()).toContain('wishlist');
        });

        test('should redirect to login page when clicking Apply for Vendor Account link (unauthenticated)', async ({ page }) => {
            await registerPage.footer.clickVendorApply();
            
            // Wait for navigation and verify redirects to login with ReturnUrl
            await page.waitForURL(/login/, { timeout: 5000 });
            expect(page.url()).toContain('/login');
            expect(page.url()).toContain('ReturnUrl=%2Fvendor%2Fapply');
        });
    });

    test.describe('Social Links', () => {
        test('should open Facebook in a new page when clicking Facebook link', async ({ page, context }) => {
            const facebookPopup = await registerPage.footer.clickFacebook();
            
            // Verify popup/new page is opened
            expect(facebookPopup).toBeDefined();
            expect(facebookPopup.url()).toContain('facebook.com');
            
            await facebookPopup.close();
        });

        test('should open Twitter in a new page when clicking Twitter link', async ({ page, context }) => {
            const twitterPopup = await registerPage.footer.clickTwitter();
            
            // Verify popup/new page is opened (Twitter rebranded to X)
            expect(twitterPopup).toBeDefined();
            expect(twitterPopup.url()).toContain('x.com');
            
            await twitterPopup.close();
        });

        test('should open YouTube in a new page when clicking YouTube link', async ({ page, context }) => {
            const youtubePopup = await registerPage.footer.clickYoutube();
            
            // Verify popup/new page is opened
            expect(youtubePopup).toBeDefined();
            expect(youtubePopup.url()).toContain('youtube.com');
            
            await youtubePopup.close();
        });

        test('should navigate to RSS feed when clicking RSS link', async ({ page }) => {
            // Note: RSS links might behave differently (download or redirect)
            const rssHref = await registerPage.footer.getLinkHref(page.locator('a[href*="rss"]'));
            expect(rssHref).toContain('/rss/');
        });
    });

    test.describe('Footer Links Verification', () => {
        test('should verify that footer links have correct href attributes', async ({ page }) => {
            const sitemapHref = await registerPage.footer.getSitemapHref();
            expect(sitemapHref).toContain('/sitemap');

            const contactUsHref = await registerPage.footer.getContactUsHref();
            expect(contactUsHref).toContain('/contactus');

            const aboutUsHref = await registerPage.footer.getAboutUsHref();
            expect(aboutUsHref).toContain('/about-us');

            const privacyHref = await registerPage.footer.getPrivacyNoticeHref();
            expect(privacyHref).toContain('/privacy-notice');
        });

        test('should verify footer is persistent on navigation back to register page', async ({ page }) => {
            // Navigate away
            await registerPage.footer.clickSitemap();
            await page.waitForURL(/sitemap/, { timeout: 5000 });

            // Navigate back to register page
            await page.goBack();
            
            // Verify footer is visible again
            expect(await registerPage.footer.isFooterVisible()).toBe(true);
        });
    });
});

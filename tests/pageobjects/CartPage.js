
const { expect } = require('@playwright/test');

class CartPage {

    constructor(page) {
        this.page = page;
        this.checkout = page.locator("text=Checkout");
    }

    async VerifyProductIsDisplayed(productName) {

        // Wait for H3 product titles to appear
        const product = this.page.locator(`h3:has-text("${productName}")`);
        await expect(product).toBeVisible();     // MUCH more reliable than waitFor()

    }

    async Checkout() {
        await this.checkout.click();
    }

}

module.exports = { CartPage };

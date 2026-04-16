
class DashBoardPage {

    constructor(page) {
        this.page = page;
        this.products = page.locator(".card-body");
        this.productsText = page.locator(".card-body b");
        this.cartButton = page.locator("button[routerlink='/dashboard/cart']");
    }

    async searchProductAddCart(productName) {

        const count = await this.products.count();

        for (let i = 0; i < count; i++) {

            const name = (await this.products.nth(i).locator("b").textContent()).trim();
            console.log("TRYING:", name, "vs", productName);

            if (name.toLowerCase() === productName.toLowerCase()) {
                console.log("MATCHED:", name);

                // FIXED ADD TO CART LOCATOR
                await this.products.nth(i).locator("button:has-text('Add')").click();

                console.log("CLICKED ADD TO CART FOR:", name);
                break;
            }
        }
    }

    async navigateToCart() {
        await this.cartButton.click();
        await this.page.waitForLoadState("networkidle");
    }

    async navigateToOrders() {
        await this.page.locator("button[routerlink='/dashboard/myorders']").click();
        await this.page.waitForLoadState("networkidle");
    }
}

module.exports = { DashBoardPage };
``

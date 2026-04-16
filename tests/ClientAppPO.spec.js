
const { test, expect } = require('@playwright/test');
const { POManager } = require('./pageobjects/POManager');
const dataSet = require("./utils/placeorderTestData.json");

for(const data of dataSet)
{
test(`Client App login for ${data.productName}`, async ({ page }) => {

    const poManager = new POManager(page);

    const loginPage = poManager.getLoginPage();
    const dashboardPage = poManager.getDashboardPage();

    await loginPage.goTo();
    await loginPage.validLogin(data.username, data.password);

    await dashboardPage.searchProductAddCart(data.productName);
    await dashboardPage.navigateToCart();

    console.log("URL after cart click:", page.url());

    const cartPage = poManager.getCartPage();
    await cartPage.VerifyProductIsDisplayed(data.productName);
    await cartPage.Checkout();

    const ordersReviewPage = poManager.getOrdersReviewPage();
    await ordersReviewPage.searchCountryAndSelect("ind", "India");
    const orderId = await ordersReviewPage.SubmitAndGetOrderId();
    console.log("ORDER ID:", orderId);

    await dashboardPage.navigateToOrders();
    const ordersHistoryPage = poManager.getOrdersHistoryPage();

    await ordersHistoryPage.searchOrderAndSelect(orderId);
    const retrievedId = await ordersHistoryPage.getOrderId();

    expect(orderId.includes(retrievedId)).toBeTruthy();
})
};

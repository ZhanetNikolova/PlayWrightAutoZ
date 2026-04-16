// Login UI -> .json

// test browser, cart-order,order details, order history
const { test, expect } = require('@playwright/test');
let webContext;

test.beforeAll(async({browser})=>
{  
   const context = await browser.newContext();
   const page = await context.newPage();
   await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
   await page.locator("#userEmail").fill("janetnikolovaa@gmail.com");
   await page.locator("#userPassword").fill("MentorMate24");
   await page.locator("[value='Login']").click();
   await page.waitForLoadState('networkidle');  // wait until all network calls are being done
   await context.storageState({path: 'state.json'});
   webContext= await browser.newContext({storageState:'state.json'});
})


test ('Client App login', async () => {
   const email = "janetnikolovaa@gmail.com";
   const productName = 'ZARA COAT 3';
   const page= await webContext.newPage();
   await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
   const products = page.locator(".card-body");

   // webContext.newPage();
   const titles = await page.locator(".card-body b").allTextContents();   //card-body b
   console.log(titles);
   const count = await products.count();
   for (let i = 0; i < count; ++i) {
      if (await products.nth(i).locator("b").textContent() === productName) {
         //add to cart
         await products.nth(i).locator("text= Add To Cart").click();
         break;
      }
   };
   await page.locator("[routerlink*='cart']").click();
   await page.locator("div li").first().waitFor();
   const bool =page.locator("h3:has-text('ZARA COAT 3')").isVisible();
   expect(bool).toBeTruthy();
   await page.locator("text=Checkout").click();
   await page.locator("[placeholder*='Country']").pressSequentially("ind",{delay:100});
   const dropdown=page.locator(".ta-results");
   await dropdown.waitFor();
    const optionsCount = await dropdown.locator("button").count();
   for (let i = 0; i < optionsCount; ++i) 
      {
          const text = await dropdown.locator("button").nth(i).textContent();
          if(text === " India")
            {
             await dropdown.locator("button").nth(i).click();
             break;

          }
   }

   expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
   await page.locator(".action__submit").click();
   await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
   const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
   console.log(orderId);
 //await page.pause();
 //navigate to My Orders
 await page.locator("button[routerlink*='myorders']").click();
   await page.locator("tbody").waitFor();
   const rows = await page.locator("tbody tr");
 
 
   for (let i = 0; i < await rows.count(); ++i) {
      const rowOrderId = await rows.nth(i).locator("th").textContent();
      if (orderId.includes(rowOrderId)) {
         await rows.nth(i).locator("button").first().click();
         break;
      }
   }
   const orderIdDetails = await page.locator(".col-text").textContent();
   expect(orderId.includes(orderIdDetails)).toBeTruthy();

});


test('Client Portal - Incorrect username/password - Log in - Grab text', async ({ page }) => {
   // const context = await browser.newContext ();
   //const page = await context.newPage ();
   await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
   console.log(await page.title());

   //testing data
   const userEmail = page.locator('#userEmail');
   const logIn = page.locator("#login");
   const card = page.locator(".card-body");

   //css -> Receiving an Error 'Incorrect username/password'
   await userEmail.fill('rahulshetty@gmail.com');
   await page.locator("[type='password']").fill("MentorMate24");
   await logIn.click();
   console.log(await page.locator("[style*= 'opacity']").textContent());
   await expect(page.locator("[style*= 'opacity']")).toContainText('Incorrect');

   //type - fill - log in 
   await userEmail.fill("janetnikolovaa@gmail.com");
   await page.locator("[type='password']").fill("MentorMate24");
   await logIn.click();

   // Confirm login successful
   await expect(page.getByText(/automation practice/i)).toBeVisible();
   console.log(await card.first().textContent());
   console.log(await card.nth(1).textContent()); // I want to grab text on the page e.g Automation 8 using CSS child
   const allTitles = await card.allTextContents();
   console.log(allTitles)


});





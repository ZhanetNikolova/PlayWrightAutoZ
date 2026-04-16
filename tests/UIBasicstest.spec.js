const {test, expect} = require('@playwright/test');


test ('First Playwright test', function name() {
    
 //playwright code - 
    //step1 - open browser
    //step2 - enter 
    //step3 - click
}
);

test ('Load Google', async ({page})=> 

{  
   await page.goto ("https://google.com") 
   // get title - assertion
   console.log (await page.title())
   await expect(page).toHaveTitle ('Google')
});



test.only('Practice - Incorrect username/password - Log in - Grab text', async ({browser})=> 

{ 
   const context = await browser.newContext ();
   const page = await context.newPage ();
   page.route('**/*.{jpg,png,jpeg}',route=> route.abort);
   await page.goto ("https://rahulshettyacademy.com/loginpagePractise/");
   console.log (await page.title()); 
   
   // testing data
   const userName = page.locator ('#username');
   const signIn = page.locator ("#signInBtn");
   const cardTitles = page.locator(".card-body a");

   // css -> Receiving an Error 'Incorrect username/password'
   await userName.fill('rahulshetty');
   await page.locator ("[type='password']").fill("Learning@830$3mK2");
   await signIn.click();
   console.log (await page.locator("[style*= 'block']").textContent());
   await expect(page.locator("[style*= 'block']")).toContainText('Incorrect');

   //type - fill - log in 
   await userName.fill("");
   await userName.fill("rahulshettyacademy");
   await signIn.click();
   console.log (await cardTitles.first().textContent());
   console.log (await cardTitles.nth(1).textContent()); // I want to grab text on the page e.g iPhone X using CSS child
   const allTitles = await cardTitles.allTextContents();
   console.log(allTitles);

});


test ('UI Controls', async ({page})=> 

{  
   await page.goto ("https://rahulshettyacademy.com/loginpagePractise/");
   const userName = page.locator("#username");
   //const  userPassword = page.locator("[type='password']");
   const signIn = page.locator ("#signInBtn");
   const documentLink = page.locator ("[href*='documents-request']");
   const dropdown = page.locator ("select.form-control");
   await dropdown.selectOption("consult");
  // await page.pause();
  await page.locator (".radiotextsty").last().click();
  await page.locator ("#okayBtn").click();
  console.log(await page.locator(".radiotextsty").last().isChecked());
  await expect(page.locator(".radiotextsty").last()).toBeChecked;
  await page.locator("#terms").click();
  await expect(page.locator("#terms")).toBeChecked;
  await page.locator("#terms").uncheck();
  expect (await page.locator("#terms").isChecked).toBeTruthy();
  await expect(documentLink).toHaveAttribute("class","blinkingText");


  //assertion
  //await page.pause();

});
// textContent() -> No
// inputValue() -> Yes
//console.log(await page.locator("#username").inputValue());


test ('Child windows handling', async ({browser})=> 
{  
   const context = await browser.newContext();
   const page = await context.newPage();
   const userName = page.locator("#username");
   await page.goto ("https://rahulshettyacademy.com/loginpagePractise/");
   const documentLink = page.locator ("[href*='documents-request']");
   
   const [newPage]=await Promise.all([   // [newPage,newPage2] - more than one page
      context.waitForEvent('page'),// this method waits for pages to open in the background of the main page / pending,regected,fulfilled
      documentLink.click(),  //new page is opened
   ])

   const text = await newPage.locator(".red").textContent();
   const arrayText = text.split("@");
   const domain = arrayText[1].split(" ") [0];
    console.log(domain);
    await page.locator("#username").fill(domain);
    //await page.pause();
       console.log(await page.locator("#username").inputValue());  // or textContent



});






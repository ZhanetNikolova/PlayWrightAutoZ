import { test, expect } from '@playwright/test';


test.beforeEach(async ({ page }) => {
  await page.goto('https://test-account.fossswimschool.com/sign-in');
});


test ('Sign In - Incorrect username/password - Authentication failed, please try again.', async ({ page })=> 

{
 // css  fill -> Receiving an Error 'Incorrect username/password'
  await page.locator ('#ffa-input-0').fill("zhanet.nikolova"); 
  await page.locator ("[type = 'password']").fill ("MentorMate24");
  await Promise.all([
  page.getByRole('button', { name: /sign in/i }).click(),]);
  await expect(page.locator('#toast-container')).toContainText('Authentication failed, please try again.');

});
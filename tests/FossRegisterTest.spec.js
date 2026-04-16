import { test, expect } from '@playwright/test';

import * as fs from 'node:fs';
import * as path from 'node:path';


test.beforeEach(async ({ page }) => {
  await page.goto('https://test-account.fossswimschool.com/register');
});

test('Register - land on Overview page', async ({ page, context }) => {


// --- Test Data ---
  const ts = Date.now(); // Date.now() връща текущото време в милисекунди, измерено от 1 януари 1970 
  const email = `zhanet.nikolova+${ts}@mentormate.com`; // use backticks for interpolation
  const password = 'MentorMate24';
  const firstName = 'Zhanet';
  const lastName = 'Nikolova';
  const phoneType = 'Mobile';
  const phone = '555-123-4567';

  // (Use these variables in the following steps)
  await page.getByLabel('First Name').fill(firstName);
  await page.getByLabel('Last Name').fill(lastName);
  await page.getByLabel(/^ Email$/).fill(email);
  await page.getByLabel('Phone type').fill('Mobile');
  await page.getByLabel('Phone type').press('Enter');
  await page.getByLabel('Phone Number').fill(phone);
  await page.getByLabel(/^ Password$/).fill(password);
  await page.getByLabel(/^ Confirm Password$/).fill(password);
  await page.getByLabel('Preferred School').fill('Highland Park');
  await page.getByLabel('Preferred School').press('Enter');


// Checkbox checked by default — assert 
  await expect(
    page.getByRole('checkbox', { label: /I want to receive marketing emails and product updates from foss/i })
  ).toBeChecked();

  // Submit and verify Overview
  await Promise.all([
      page.getByRole('button', { name: /create account/i }).click(),
      page.waitForURL(/\/overview/i),
  ]);

 await expect(page).toHaveURL(/\/overview/i);
  await expect(page.getByRole('heading', { name: /overview/i })).toBeVisible();


// --- SAVE USER FILE ---
// Create directory if missing
const dir = path.join(process.cwd(), 'tests', 'test-data');
if (!fs.existsSync(dir)) {
  fs.mkdirSync(dir, { recursive: true });
}

// Create the file inside 'registeredUser' directory
const filePath = path.join(dir, 'registeredUser.json');
fs.writeFileSync(
  filePath,
  JSON.stringify({ email, password }, null, 2),
  'utf8' // encoding - казваме на Node.js да запише файла като UTF‑8 текст.
);

console.log('Saved user to:', filePath);

  await context.close();
})
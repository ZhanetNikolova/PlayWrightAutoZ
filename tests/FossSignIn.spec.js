import { test, expect } from '@playwright/test';

import * as fs from 'node:fs';
import * as path from 'node:path';
``

test.beforeEach(async ({ page }) => {
  await page.goto('https://test-account.fossswimschool.com/sign-in');
   const filePath = path.join(process.cwd(), 'tests', 'test-data', 'registeredUser.json');
     if (!fs.existsSync(filePath)) {
   throw new Error('registeredUser.json not found. Run Register + Sign In tests first.');
  }
 const { email, password } = JSON.parse(fs.readFileSync(filePath, 'utf8'));
 
  await page.getByLabel(/^ Email$/).fill(email);
  await page.getByLabel(/^ Password$/).fill(password);
  await Promise.all([
    page.getByRole('button', { name: /sign in/i }).click(),
    page.waitForURL(/\/overview/i),
  ]);

  await expect(page).toHaveURL(/\/overview/i);
  await expect(page.getByRole('heading', { name: /Enroll in a Class/i })).toBeVisible();

});



test ('Add Student', async ({ page }) => 
  {
  
  // Click "Add Student" 
  await page.getByRole('button', { name: /add student/i }).click();

  // Verify Add New Student screen opens (adjust selectors as needed)
  await expect(page.getByRole('heading', { name: /add new student/i })).toBeVisible();

  // Fill Add New Student form and use unique names so tests don't conflict
  const studentFirst = `Student${Date.now().toString().slice(-4)}`;
  const studentLast = 'Automation';

  // Fill First Name, Last Name fields
  await page.getByLabel('First Name').fill(studentFirst);
  await page.getByLabel('Last Name').fill(studentLast);
  
  // Create random DOB
  const mm = String(Math.floor(Math.random() * 12) + 1).padStart(2, '0');
  const dd = String(Math.floor(Math.random() * 28) + 1).padStart(2, '0');
  const yyyy = String(2010 + Math.floor(Math.random() * 10)); // between 2010–2019

  await page.getByPlaceholder(/^MM$/i).fill(mm);
  await page.getByPlaceholder(/^DD$/i).fill(dd);
  await page.getByPlaceholder(/^YYYY$/i).fill(yyyy);

  // Select Ability 
  await page.getByLabel('Ability').fill('First in-water experience');
  await page.getByLabel('Ability').press('Enter');


  // Submit form (button: Add Student)
  const saveBtn = page.getByRole('button', { name: /add student/i });
  await expect(saveBtn).toBeEnabled();
  await saveBtn.click();

  // Success message appears
  await expect(page.getByText(/success/i)).toBeVisible();

  // You return to Overview page
  await expect(page).toHaveURL(/\/overview/i);
  await expect(page.getByRole('heading', { name: /Enroll in a Class/i })).toBeVisible();

  // Build a robust regex like: /Student1234\s+Automation/i
  const studentFullName = new RegExp(`${studentFirst}\\s+${studentLast}`, 'i');

  // Assert the student's name is visible in the page
  await expect(page.getByText(studentFullName)).toBeVisible({ timeout: 7000 });
  //await context.close();
  });
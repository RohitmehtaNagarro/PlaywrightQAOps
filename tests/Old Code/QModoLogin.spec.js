import { test, expect } from '@playwright/test';

test('test Qmodo Login', async ({ page }) => {

  //Load Url
  await page.goto('https://qaapp.qmodoai.com/')

  //Do Login
  const txtEmail = page.locator('#mat-input-0');
  const btnSubmit = page.locator('.button-native');
  const txtPassword = page.locator('//input[@type="password"]');
  const btnLogin = page.locator("//ion-button[@type='submit']");
  await txtEmail.fill('Rohit.mehta@nagarro.com')
  await btnSubmit.click()
  await txtPassword.fill('Qwerty@123')
  await btnLogin.click();
  

  //Dashboard Visibility
  const lblWorkspace =page.locator("span[class='heading']")
  await expect(lblWorkspace).toBeVisible();
  // await lblWorkspace.waitFor({state:'visible'});
  // await page.locator("span[class='heading']").waitFor({state:'visible'});
  

  
  // Workspace & Location Selection
  await page.locator('ion-radio').getByText('Nagarro Test').click();
  await page.locator('ion-radio').getByText('Augusta').click();
  await page.getByRole('button', { name: 'Save and Continue'}).click();
  // await page.locator('ion-radio').filter({ hasText: 'Nagarro Test' }).click();
  //div[text()='Nagarro Test']

  await page.locator('qmodo-dashboard-dskt div').getByText('Assets').click()
  //qmodo-dashboard-dskt//ion-label[text()='Assets']

  await page.waitForTimeout(4000)

});


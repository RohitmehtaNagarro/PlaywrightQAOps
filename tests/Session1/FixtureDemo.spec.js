import {test as baseTest} from '@playwright/test'

const test = baseTest.extend({
    authenticatedPage: async ({page}, use) => {    
        await page.goto('https://www.demoblaze.com/');
        await page.click('id=login2');
        await page.fill("//input[@id='loginusername']",'rohitplaywright');
        await page.locator('id=loginpassword').fill('test@123');
        await page.click("//button[normalize-space()='Log in']");
        
        await use(page);
    },
});


test('authenticated test', async ({ authenticatedPage}) => {
    await authenticatedPage.goto('https://www.google.co.in/');
  });
  


  

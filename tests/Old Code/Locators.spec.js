const{test,expect}=require('@playwright/test')

// test('Locators in Playwright', async ({page})=>{

//         await page.goto('https://www.demoblaze.com/');

//         await page.click('id=login2');
//         // await page.locator('id=login2').click();

//         await page.fill("//input[@id='loginusername']",'rohitplaywright');
        // await page.locator('id=loginpassword').fill('test@123');

//         await page.click("//button[normalize-space()='Log in']")

//         await expect(page.locator("id=logout2")).toBeVisible();

// })

test('Multiple Elements with same Locator ', async ({page})=>{

        await page.goto('https://www.demoblaze.com/');

        const mobileNameElements = await page.$$("//h4[@class='card-title']//a")

        for (const ele of mobileNameElements ){
                const linkText = await ele.textContent();

                console.log(linkText);
        }


})
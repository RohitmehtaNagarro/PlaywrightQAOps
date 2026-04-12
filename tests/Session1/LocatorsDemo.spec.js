import  {test, expect} from '@playwright/test'

// Rohit prod fixes 12-04-2026 _002

test('Validate Get By Locators', async ({page})=>{
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    const imgCompanyLogo =  page.getByRole('img' , {name:'company-branding'})
    await expect(imgCompanyLogo).toBeVisible();

    const imgCompanyLogo1 = page.getByAltText('company-branding')
    await expect(imgCompanyLogo1).toBeVisible();

    await page.getByText('Login').toBeVisible

    await page.getByPlaceholder('Username').fill('Admin')
    await page.getByRole('textbox', {name:'password'}).fill('admin123')

    await page.getByRole('button', {type:"submit"}).click()

    // await expect(page.getByTitle('Assign Leave')).toHaveText('Assign Leave')
})

test('Validate Xpath CSS Locators', async({page})=>{
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    
    //-->CSS Locator
    await expect(page.locator('img[alt="company-branding"]')).toBeVisible()
    await page.locator('input[name="password"]').fill('admin123')

    //-->Xpath Locator
    await page.locator('//input[@name="username"]').fill('Admin')
    await expect(page.locator('//p[text()="Username : Admin"]')).toBeVisible()


     //-->CSS Xpath Locator
    await expect(page.locator('button[type="submit"]')).toBeVisible()
    await page.locator('//button[@type="submit"]').click()
    
})

test('Multiple Elements with same Locator ', async({page})=>{
    await page.goto('https://www.demoblaze.com/');
    await page.waitForSelector("//h4[@class='card-title']//a");
    const mobileNameElements = await page.$$("//h4[@class='card-title']//a");
    
    for (const ele of mobileNameElements ){
            const linkText = await ele.textContent();
            console.log(linkText);
    }
})


test('Locators in Playwright', async ({page})=>{
        await page.goto('https://www.demoblaze.com/');

        await page.click('id=login2');
        // await page.locator('id=login2').click();

        await page.fill("//input[@id='loginusername']",'rohitplaywright');
        await page.locator('id=loginpassword').fill('test@123');

        await page.click("//button[normalize-space()='Log in']")

        await expect(page.locator("id=logout2")).toBeVisible();
})

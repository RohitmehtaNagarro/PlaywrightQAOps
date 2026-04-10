import{test,expect} from '@playwright/test';

// const {test,expect}=require('@playwright/test');


test('Validating Build in Locators ', async({page})=>{
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    
    const logo =page.getByAltText('company-branding')
    await expect(logo).toBeVisible();

    await page.getByPlaceholder('Username').fill('Admin')
    await page.getByPlaceholder('Password').fill('admin123')
    await page.getByRole('button', {type: 'submit'}).click();

    await page.getByRole('heading', {name :'Dashboard'}).toBeVisible;
})

test('test', async ({ page }) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.getByPlaceholder('Username').fill('Admin');
    await page.getByPlaceholder('Password').fill('admin123');
    await page.getByRole('button', { name: 'Login' }).click();
    await page.getByRole('link', { name: 'Leave' }).click();
    await page.getByText('John Doe').click();
    await page.getByRole('menuitem', { name: 'Logout' }).click();
  });
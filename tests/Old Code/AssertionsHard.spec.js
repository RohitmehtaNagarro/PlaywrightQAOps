import{test, expect} from '@playwright/test'
import exp from 'constants'
import { parseEnv } from 'util'

test('Hard Assertion', async ({page})=>{
    await page.goto('https://demo.nopcommerce.com/register')

    await expect(page).toHaveURL('https://demo.nopcommerce.com/register')

    await expect(page).toHaveTitle('nopCommerce demo store. Register');

    await expect(page.locator('#FirstName')).toBeVisible();

    await expect(page.locator('#gender-male')).toBeEnabled();

    await expect(page.locator('#gender-male')).not.toBeHidden();

    await expect(page.locator('#FirstName')).not.toBeDisabled();

    const radioBtnFemale =  page.locator('#gender-female');
    
    await radioBtnFemale.click();

    await expect(radioBtnFemale).toBeChecked();

    const txtEmail = page.locator('#Email')

    await expect(txtEmail).toHaveAttribute('type','email');


    //Soft Assertion
    await expect.soft(page.locator('.page-title h1')).toHaveText('Register')
    //


    
    await expect(page.locator('.page-title h1')).toContainText('ster')

    const txtFirstName = page.locator('.inputs #FirstName')

    await txtFirstName.fill('Test123')

    await expect(txtFirstName).toHaveValue('Test123')

    await expect(page.locator("//select[@name='DateOfBirthDay']/option")).toHaveCount(32)
})


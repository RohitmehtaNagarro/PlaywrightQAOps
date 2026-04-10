import{test, expect} from '@playwright/test'

test('Test Dropdown functions', async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')

    const dropDownCountry = page.locator('#country');
    
    await dropDownCountry.selectOption('Japan')
    await page.waitForTimeout(2000)

    await dropDownCountry.selectOption({value:'uk'})
    await page.waitForTimeout(2000)

    await dropDownCountry.selectOption({label: 'India'})
    await page.waitForTimeout(2000)

    await dropDownCountry.selectOption({index: 3})
    await page.waitForTimeout(2000)




})
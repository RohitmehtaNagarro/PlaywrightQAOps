import{test, expect} from '@playwright/test'

test('Single File Upload', async ({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')

    // await page.locator('#singleFileInput').setInputFiles('tests/TestPlaywright.txt') 
    await page.setInputFiles('#singleFileInput', 'tests/TestPlaywright.txt') 
    
    await page.waitForTimeout(5000)

    await page.click("//button[text()='Upload Single File']")

    await expect(page.locator('#singleFileStatus')).toHaveText('Single file selected: TestPlaywright.txt, Size: 15 bytes, Type: text/plain')
})


test.only('Multiple File Upload', async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.locator('#multipleFilesInput').setInputFiles(['tests/TestPlaywright.txt', 'tests/TestPlaywright1.txt', 'tests/TestPlaywright2.txt'])
    await page.waitForTimeout(5000)
})
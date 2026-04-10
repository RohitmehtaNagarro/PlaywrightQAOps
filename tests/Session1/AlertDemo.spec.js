import{test, expect} from '@playwright/test'


test('Simple Ok Alert ', async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/');

    page.on('OK Alert', async dialog=>{
        expect(dialog.type()).toContain('alert');
        expect(dialog.message()).toContain('I am an alert box!');
        await dialog.accept();
        
    })
    await page.click('id=alertBtn')
    await page.waitForTimeout(2000)
})

test('Confirmation Alert Ok Cancel', async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')

    page.on('dialog', async dialog=>{
        console.log(dialog.message());
        expect(dialog.type()).toContain('confirm');
        expect(dialog.message()).toContain('Press a button!')
        await dialog.accept();
    })
    await page.click('id=confirmBtn')
    await page.waitForTimeout(2000)
})

test.skip('Promt Alert', async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')

    page.on('dialog', async dialog=>{
        expect(dialog.type()).toContain('prompt')
        expect(dialog.message()).toContain('Please enter your name:')
        expect(dialog.defaultValue()).toContain('Harry Potter')
        await dialog.accept('Playwright');
    })

    await page.click('id=promptBtn')
    await page.waitForTimeout(2000)
    await expect(page.locator('#demo')).toHaveText('Hello Playwright! How are you today?')
})



test.skip('Default Alert', async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/');

    await page.waitForTimeout(5000)
    await page.click('id=alertBtn')
    await page.waitForTimeout(5000)
    await page.click('id=promptBtn')
    await page.waitForTimeout(5000)
    await page.click('id=confirmBtn')
    await page.waitForTimeout(5000)
})
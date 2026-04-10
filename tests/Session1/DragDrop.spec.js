import{test,expect} from '@playwright/test'


test('Drag & Drop', async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')

    await page.waitForTimeout(5000)
    const source = await page.locator('#draggable')
    const destination = await page.locator('#droppable')
    // const destination = await page.locator('#textarea')

    await source.hover()
    await page.mouse.down()
    await destination.hover()
    await page.mouse.up()
    
    await page.waitForTimeout(5000)
   
})


test.only('Drag & Drop Direct', async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')

    await page.waitForTimeout(3000)
    const source = await page.locator('#draggable')
    const destination = await page.locator('#textarea')

    await source.dragTo(destination)
    await page.waitForTimeout(5000)
   
})
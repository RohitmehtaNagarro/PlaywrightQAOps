import{test, expect} from '@playwright/test'
import exp from 'constants';

test('Valdiate Checkbox', async({page})=>{

    await page.goto('https://www.ironspider.ca/forms/checkradio.htm')
    
    const cbRed = page.locator("//input[@value='red']");
    const cbYellow = page.locator("//input[@value='yellow']");

    await cbRed.check();
    await expect(cbRed).toBeChecked();
    expect(cbRed.isChecked()).toBeTruthy();
    // await expect.soft(cbYellow).toBeChecked();
    
    await page.waitForTimeout(5000)


})
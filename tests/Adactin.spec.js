const { chromium } = require('@playwright/test');
describe('Adactin Hotel Login', function (){
    this.timeout(10000);
    let browser;
    let page;

    before(async function(){
        page = await browser.newPage();
        await page.goto('https://adactinhotelapp.com/'); 
    });
});
    it('Selectors',async function(){
        await page.locator("#username").fill('dhivya25');
        await page.locator("#password").fill('Dhivj@1997');
        await page.locator("#login").click();
        await page.locator("#location").selectOption('Dubai');
        await page.locator("#hotels").selectOption('Burj khalifa');
        await page.locator("#room_type").selectOption('Double');
        await page.locator("#room_nos").selectOption('1');
        await page.locator("#datepick_in").fill("24/03/2026");
        await page.locator("#datepick_out").fill("25/03/2026");
        await page.locator("#adult_room").selectOption('2');
        await page.locator("#child_room").selectOption('2');
        await page.locator("#Submit").click();
        await page.waitForTimeout(5000);
        await page.screenshot({ path : 'fullpage.png', fullPage : true});
    });

        after('close browser',async function(){
            const orderNo = page.locator('#order_no');
            await orderNo.waitFor({ state : 'visible',timeout : 10000});
            console.log('Successfully Booked! Order ID:',await orderNo.inputValue())
        });
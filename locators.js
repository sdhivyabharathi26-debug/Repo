
import{test}from'@playwright/test';
test('takescrn',async({page})=>{
    await page.goto("https://www.flipkart.com");
    await page.waitForTimeout(5000);

    //let elementOne=page.getByText('Fresh');
    //await elementOne.click();

    //let plchold=page.getByPlcholder('Search for Products,Brands and More');
     //await plchold.fill("iphone 14 pro max");


    let alttxt=page.getByAltText('Flight Bookings');
     await alttxt.click();


    await page.waitForTimeout(5000);

    //await page.screenshot({path:'test-results/screenshot.png',fullPage:true});
    //await page.close();

});
import{test}from'@playwright/test';
test('takescrn',async({page})=>{
    await page.goto("https://www.facebook.com");
    await page.waitForTimeout(5000);

    let elemId=page.getByTestId('royal-email');
     await elemId.fill("dhivya");

    //let elempwd=page.locator("/input[type='password']");
     //await elempwd.fill("dhivya@123");

    //let loginbtn=page.getByRole('button',{name:'Log In'});
     //await loginbtn.click();

    //await page.getByText('Fresh').click;

    await page.waitForTimeout(5000);

//await page.screenshot({path:'test-results/screenshot.png',fullPage:true});
    await page.close();

});
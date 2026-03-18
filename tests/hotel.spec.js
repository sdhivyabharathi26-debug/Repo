const {except} =require('@playwright/test');
describe("Adactin Hotel Login",function(){

    let page;

    before(async function (){
        console.log("1.Before - Launch Url");
    await page.goto("https://adactinhotelapp.com/")
    });

    after(async function () {
        console.log("5.After - Close Browser");
    await browser.closer();
    });

    BeforeEach(async function() {
        console.log("2.BeforeEach - Open Login Page");
        // console.log("Login Page");
    });
    
    AfterEach(async function() {
        console.log("4.AfterEach - Test Completed");
    });

    it("Test Case - Login Only",async function() {
        console.log("3.Executing Login Steps");
    
    await page.waitForTimeout(3000);
    });
});

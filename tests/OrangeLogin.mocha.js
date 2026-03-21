const { chromium } = require('playwright');
const assert = require ('assert');
const LoginPage = require ('../tests/LoginPage');

describe("OrangeHrm ", function () {
    let browser;
    let page;
    let loginPage;

    before("load",async function () {
        console.log("1. Before - open Browser");
        browser = await chromium.launch({ headless: false });
        page = await browser.newPage();
        loginPage = new LoginPage(page);
    });
    after(async function () {
        console.log("5. After - Close Browser");
        await browser.close();
    });
    beforeEach(async function () {
        console.log("2. BeforeEach - Open Login Page");
        await loginPage.openURL();
    });
    afterEach(async function () {
        console.log("4. AfterEach - Test Completed");
    });
    it("loginPage", async function () {
        // console.log("3. Executing Login Test");
        await loginPage.openURL();
        await loginPage.login("Admin", "admin123");
        await page.waitForTimeout(2000);
        // Assertion
        const title = await page.title();
        assert.equal(title.includes("OrangeHRM"), true);
    });
});

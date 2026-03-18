const {test} = require('@playwright/test')

const HrmLogin = require('../test/MARRIT/Pages/OrangeHrmLoginPage')


test('Hrm Login', async ({ page}) => {
  
    const hrm = new HrmLogin(page);
     
    await hrm.goto();
    await page.waitForTimeout(3000);
    await hrm.login("Admin","admin123")
});

//   module.exports = HrmLogin;
































// let{test,expect} = require('@playwright/test');

// import OrangeHRMLoginPage from "../Pages/OrangeHrmLoginPage"
 
// test('OrangeHRMLogintest',async({page})=>{
// let HRMLogintest = new OrangeHRMLoginPage(page);
// await HRMLogintest.navigation();
// await HRMLogintest.login("Admin","admin123");
// });
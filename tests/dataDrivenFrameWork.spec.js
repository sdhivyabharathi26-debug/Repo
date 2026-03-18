const { test, expect } = require('@playwright/test');
const HrmLogin = require ('../Pages/OrangeHrmLoginPage.js')
const { readFromExcel } = require ('../utils/Excelutils');

const readData = readFromExcel('test_data/Book1.xlsx','Sheet1');

test.describe('ohrmDdFrameWork', () => {

  readExcel.forEach((data) => {

    test(`login credentials ${data.username}`, async ({ page }) => {

        const hrm = new HrmLogin(page);

             await hrm.go();
    
        if(data.username=="Admin"&& data.passwords=="admin123"){
          await hrm.log(data.usernames,data.passwords)
        }
        else{
          console.log(`User ${data.usernames} and Password ${data.passwords} not a Valid Credentials.`)
        }
    });

  });

});
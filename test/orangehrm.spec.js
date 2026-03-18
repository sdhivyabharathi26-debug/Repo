import {test} from '@playwright test'

import HrmLoginPage from ('../Pages/OrangeHrmLoginPage')

test('Hrm Login', async ({ page}) => {
  
    const hrm = new HRMLoginPage(page);
     
    await hrm.goto();
    await hrm.login("Admin","admin123")
});

 module. exports =HrmLogin

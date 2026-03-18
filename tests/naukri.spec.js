const {test} = require('@playwright/test');
const Naukri = require('../pages/naukri');
test ('naukri', async({page})=> {

    let nsite = new Naukri(page);
    await nsite.timeout();
    await nsite.loginpage("dhivya25@gmail.com","dxb");
    await nsite.profileselect();
    await nsite.profileedit("Software Testing");
});
module.exports=Naukri;
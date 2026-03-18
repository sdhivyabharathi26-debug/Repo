const {test,except}=require('@playwright/test')
class HrmLogin{
    constructor(page){
        this.page=page;

        this.username = page.locator('input[name="username"]');
        this.password = page.locator('input[name="password"]');
        this.loginButton = page.locator('button[type="submit"]');
    }

async goto(){
    await this.page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
}

async login(Username,password){
     
   await this.username.fill(Username);
   await this.password.fill(password);
   await this.loginButton.click();
}

async closebrowser(){
    await this.page.close();
}
}
module.exports = HrmLogin;
exports.LoginPage =
class LoginPage{

    constructor(page){
        this.page=page;
        this.userName = page.getByPlaceholder('Username');
        this.passWord = page.getByRole('textbox', {name:'password'});
        this.loginButton = page.getByRole('button', {type:"submit"});
    }
    async gotoLoginPage(){
        await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    }

    async doLogin(){
        await this.userName.fill('Admin');
        await this.passWord.fill('admin123');
        await this.loginButton.click();
       
          await this.page.waitForTimeout(5000)
    }
}
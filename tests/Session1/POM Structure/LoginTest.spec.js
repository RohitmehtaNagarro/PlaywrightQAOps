import {test, expect} from '@playwright/test'
import { LoginPage } from './LoginPage';



test('Test POM', async({page})=>{    
    const login = new LoginPage(page);
    await login.gotoLoginPage();
    await login.doLogin();
})
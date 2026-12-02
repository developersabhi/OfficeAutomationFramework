import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

export const test = base.extend({
    loginPage:async({page},use)=>{
        console.log('LoginPage fixture setup');
        const loginPage = new LoginPage(page);
        await loginPage.open();
        await use(loginPage);
        console.log('LoginPage fixture teardown');
    }
});

export { expect } from '@playwright/test';
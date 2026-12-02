import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';

export const test = base.extend({
    loginPage:async({page},use)=>{
        console.log('LoginPage fixture setup');
        const loginPage = new LoginPage(page);
        await loginPage.open();
        await use(loginPage);
        console.log('LoginPage fixture teardown');
    },

    dashboardPage: async({page}, use)=>{
        console.log('Dashboard fixture setup');
        const dashboardPage = new DashboardPage(page);
        await use(dashboardPage);
        console.log('Dashboard fixture teardown');
    }
});

export { expect } from '@playwright/test';
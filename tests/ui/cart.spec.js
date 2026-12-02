import { test, expect } from "../../fixtures/testFixtures.js";

test('User should add product to cart successfully', async( { loginPage, dashboardPage, page})=>{

    await loginPage.login('standard_user', 'secret_sauce');
    await dashboardPage.addProductToCart('Sauce Labs Backpack');
    // await page.pause()
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
})
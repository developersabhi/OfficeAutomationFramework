export class DashboardPage {
    constructor(page){
        this.page = page;
        this.inventoryList = page.locator('.inventory_list')
    }

    async verifyDashboard(){ 
        await this.inventoryList.waitFor({
            state: 'visible'
        })
    }

    async addProductToCart(productName){
        const product =  this.page.locator('.inventory_item').filter({ hasText : productName });
        await product.getByRole('button', { name: 'Add to cart' }).click();
    }
}
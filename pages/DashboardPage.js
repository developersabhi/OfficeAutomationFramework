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
}
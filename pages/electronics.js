export class electronics {

    constructor(page, expect) {
        this.page = page;
        this.expect = expect;
        this.electronics = page.locator("//a[text()='Electronics']");
        this.sortBy = page.locator("#sort");
        this.inStockOnly = page.locator("//label[text()='In stock only']");
        this.allProducts = page.locator("//div[@data-testid='product-grid']/article/div/h3/a");

    }
    async navigateToElectronics() {
        await this.page.goto('./');
        await this.electronics.click();

    }

    async sortProducts(sortBy) {
        await this.sortBy.selectOption(sortBy);
    }

    async filterInStockOnly() {
        await this.inStockOnly.check();

    }

    async displayAllProducts() {
        await this.page.waitForTimeout(2000);
        console.log("Total Products: " + await this.allProducts.count());
        console.log(await this.allProducts.allTextContents());
    }

}
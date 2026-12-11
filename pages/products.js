export class products {

    constructor(page, expect) {
        this.expect = expect;
        this.page = page;
        this.allProducts = page.locator("//div[@data-testid='product-grid']/article/div/h3/a");
        this.productPages = page.locator("//button[text()='Next ›']/preceding-sibling::button[1]");
        this.nextButton = page.locator("//button[text()='Next ›']");
        this.searchInput = page.locator("#search");
        this.size = page.locator("#size-select");
        this.quantityDecrease = page.locator("//button[@aria-label='Decrease quantity']");
        this.quantityIncrease = page.locator("//button[@aria-label='Increase quantity']");
        this.addToWhishlist = page.locator("//button[@aria-label='Add to wishlist']");
        this.addToCart = page.locator("//button[text()='Add to cart']");
        this.cart = page.locator("//span[text()='Cart']");
        this.cartProducts = page.locator("tbody")

    }

    async navigateToProductsPage() {
        await this.page.goto('');
    }

    async displayAllProducts() {
        await this.page.waitForTimeout(3000);
        const totalPages = await this.productPages.textContent();
        let count = 0;
        for (let i = 1; i <= totalPages; i++) {
            if (i > 1) {
                await this.nextButton.click();
                await this.page.waitForTimeout(3000);
            }
            console.log(await this.allProducts.allTextContents());
            count += await this.allProducts.count();
            console.log("Total products displayed: " + count);

        }
        console.log("Total products displayed: " + count);
    }

    async searchProduct(productName, color, size) {
        await this.searchInput.fill(productName);
        await this.page.getByAltText(productName).click();
        //size
        await this.size.selectOption(size);
        //color
        await this.page.locator(`//label[text()='${color}']`).click();
        //quantity
        await this.quantityIncrease.click();
        //whishlist
        await this.addToWhishlist.click();
        //add to cart
        await this.addToCart.click();
        //open cart
        await this.cart.click();

    }

}
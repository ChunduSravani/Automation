export class Books {
    constructor(page) {
        this.page = page;
        this.booksBtn = page.getByTestId("category-books");
        this.bookdetails = page.getByTestId("product-details-6");
        this.productname = page.getByTestId("product-name");
        this.description = page.getByTestId("tab-description")
        this.descriptionCont = page.getByTestId("tab-content-description");
        this.spec = page.getByTestId("tab-specs");
        this.specCont= page.getByTestId("specs-table");
        this.review = page.getByTestId("tab-reviews");
        this.reviewCont  = page.getByTestId("tab-content-reviews");
        this.sizeOpt = page.locator("#size-select");
        this.colorOpt = page.getByTestId("color-black");

    }
    async openProductsPage() {
        this.page.goto('');
    }
    async BooksValidation() {
        await this.booksBtn.click();
        await this.bookdetails.click();
        const descOption = await this.descriptionCont.textContent();
        await this.spec.click()
        const specOption = await this.specCont.allTextContents();
        await this.review.click();
        const reviewOption = await this.reviewCont.allTextContents();
        const productDetails = await this.productname.textContent();
        await this.sizeOpt.selectOption("XS");
        await this.colorOpt.check();
        return { productDetails, descOption, specOption, reviewOption };


    }

}
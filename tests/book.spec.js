import { Books} from "../pages/books";
import {test,expect} from "@playwright/test";
test("Opening Books Website", async({page})=>{
    const bookobj = new Books(page);
    bookobj.openProductsPage()
    await expect(page).toHaveURL("https://playground.qatools.dev/qashop/products");
    await expect(page).toHaveTitle("Test Automation Playground");
    const result = await bookobj.BooksValidation();``
    await expect(page).toHaveURL("https://playground.qatools.dev/qashop/products/6");
    expect(result.descOption).toContain('mystery novel');
    console.log(result.descOption);
    expect(result.specOption).toContain("BrandPageTurnerCategoryBooksDefault colorMultiTagsfiction, mysterySKUSKU-0006");
    console.table(result.specOption);
    console.log(result.reviewOption);
    console.log(result.productDetails);
    expect(result.productDetails).toContain('Hardcover Novel');
     

})
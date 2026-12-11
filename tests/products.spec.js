import {test,expect} from '@playwright/test';
import {products} from '../pages/products.js';

test("Verify all products are displayed",async({page})=>{

    const product=new products(page,expect);
    await product.navigateToProductsPage();
    
    await expect(page).toHaveTitle("Test Automation Playground");
    await expect(page).toHaveURL(/products/);

    await product.displayAllProducts();
    await expect(product.allProducts).toHaveCount(6);

    await product.searchProduct("Coffee Maker","Black","L");
    await expect(product.cartProducts).toHaveCount(1);

})
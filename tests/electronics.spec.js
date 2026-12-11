import {test,expect} from '@playwright/test';
import {electronics} from '../pages/electronics.js';

test("Verify all products in electronics are displayed",async({page})=>{
    const electronic=new electronics(page,expect);
    
    await electronic.navigateToElectronics();
    await electronic.sortProducts("Price: low to high");
    await electronic.filterInStockOnly();
    await electronic.displayAllProducts();
    await expect(electronic.allProducts).toHaveCount(3);
})
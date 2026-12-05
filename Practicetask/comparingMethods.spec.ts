import{test, expect, Locator} from "@playwright/test";
const baseURL = "https://demowebshop.tricentis.com/";
test("comparingMethods", async({page})=>{


await page.goto(baseURL);

const products : Locator = page.locator("div.product-item");
await products.first().waitFor();
console.log(products);

const productsLocartorsArray : Locator[] = await products.all();//********** */

console.log(productsLocartorsArray);
console.log(page.locator("div.product-item").nth(1).allTextContents);




})
import {test, expect, Locator} from "@playwright/test"

const baseURL= "https://www.bstackdemo.com/";

test("Basic clearing task1",async ({page})=>{ 

await page.goto(baseURL);
const lowestToHighest : Locator = page.locator("//div[@class='sort']//select/..//option[@value='highestprice']");
const orderBySelect: Locator = page.locator("div[class='sort'] select");

await orderBySelect.selectOption("Highest to lowest");

const validator : boolean =  await orderBySelect.isEnabled();
const validator2 : boolean = await (orderBySelect).isVisible();

if(validator2){


console.log("It is visible");

}
else{
    console.log("It is not visible");
}

console.log("orderBySelect");
await page.waitForTimeout(20000);

})

test("Retrieve and print product information", async ({page})=>{

await page.goto(baseURL);
const names : Locator = page.locator("p.shelf-item__title");
const prices : Locator = page.locator("div.val"); 
await prices.first().waitFor(); 
await names.first().waitFor();
const pricesArray : string[] = (await prices.allTextContents()).map(prices=>prices.trim());
const namesArray : String[] = (await names.allTextContents()).map(names=>names.trim());
console.log(pricesArray);
console.log(namesArray);

const pricesCount : number = await prices.count();
const namesCount : number = await names.count();

expect(pricesCount).toEqual(namesCount);

//expect(pricesArray).toEqual(namesArray);
// for(let i=0; i<=namesArray.length; i++){
// console.log(namesArray pricesArray);

//};



})

test("Regarding the last product", async ({page})=>{

await page.goto(baseURL);
const names : Locator = page.locator("p.shelf-item__title");
const prices : Locator = page.locator("div.val"); 
await prices.first().waitFor(); 
await names.first().waitFor();
const pricesArray : string[] = (await prices.allTextContents()).map(validator=>validator.trim());
const namesArray : string[] = (await names.allTextContents()).map(names=>names.trim());

const firstPrice : string = pricesArray[0];
const firstName  : string = namesArray[0];

console.log();
console.log();







})
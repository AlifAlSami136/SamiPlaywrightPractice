import {test,expect,Locator} from "@playwright/test";

test("Finding hidden and bootstrap Locators" ,async({page})=>{


await page.goto("https://www.flipkart.com/");

await page.pause();


})

import {test, expect , Locator} from "@playwright/test";

test("Static Table Handling", async({page})=>{

await page.goto("https://testautomationpractice.blogspot.com/");

const tableLocator: Locator = page.locator("//tbody");
const tableRows : Locator = page.locator("(//tr)[1]");// could have been done directly by locator chaining also 

const tableColumns : Locator = page.locator("");

/* 1) Counting number of rows in a table */
await expect(tableRows).toHaveCount(7);

const tableRowCount : number = await tableRows.count();
 console.log(tableRowCount);

 expect(tableRowCount).toBe(7);



})
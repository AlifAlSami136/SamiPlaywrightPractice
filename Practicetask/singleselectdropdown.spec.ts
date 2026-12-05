// import { test, expect , Locator} from '@playwright/test';


// const baseURL = 'https://testautomationpractice.blogspot.com/';
// test('Single Select Dropdown', async ({ page }) => {
//   await page.goto(baseURL);
// const countryLocator : Locator = page.locator('#country'); // By using Locator

// //1) Select option from the dropwdown (4 Ways)

// await countryLocator.selectOption('India');// visible text

// await countryLocator.selectOption({value: "india"});// by value

// await countryLocator.selectOption({index: 3});// by index

// //await countryLocator.selectOption({label: "india"}) // by label-

// await page.waitForTimeout(5000);    

 
// });

// test("Country count", async ({page})=>{
//      await page.goto(baseURL);

//     //2) Checking dropdown count    

// const countryCount : Locator = page.locator('#country>option'); // By using Locator 

// await expect(countryCount).toHaveCount(10); // 10 options in the dropdown


// await page.waitForTimeout(5000);    
// })

// //Test if a option is present in the dropdown or not
// test("Test if a option is present in the dropdown or not ", async ({page})=>{
//   await page.goto(baseURL);
//   const countryCount : Locator = page.locator('#country>option');
  
// //const arrayContainer : string[] = (await countryCount.allTextContents()).map(text=>text.trim()) // get all the text contents of the options and trim them

// // console.log(arrayContainer);



// //doing the same thing with loop instead of map 
//   const arrayContainer : string[] = (await countryCount.allTextContents())
// for(let oikireoikire =0; oikireoikire < arrayContainer.length; oikireoikire++){



// arrayContainer[oikireoikire]= arrayContainer[oikireoikire].trim();


// }
// console.log(arrayContainer);
// expect(arrayContainer).not.toContain("Bangladesh"); // check if Bangladesh is present in the dropdown   


// await page.waitForTimeout(5000);

// })

// test("Whatever comes next ", async ({page})=>{




// })

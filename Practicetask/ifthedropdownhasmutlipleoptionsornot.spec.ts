// import {test, expect,Locator} from '@playwright/test';  

// test.only("Check if the dropdown has multiple options or not", async ({page})=>{
//     await page.goto('https://testautomationpractice.blogspot.com/');  
    
    
// const colorContainer : Locator = page.locator('#colors>option'); // By using Locator

// const colorArray : string[] = (await colorContainer.allTextContents()).map(text=>text.trim()); // get all the text contents of the options and trim them

// const nonduplicateSet = new Set<String>(); // Set duplicates not allowed 

// const duplicateArray : string[] = []; // Set duplicated allowed 


// for (const paglacolor of colorArray){
// if(nonduplicateSet.has(paglacolor)){
//     duplicateArray.push(paglacolor);
// } else {
//     nonduplicateSet.add(paglacolor);
// }
// }

// console.log(duplicateArray);
// console.log(nonduplicateSet);

// expect(duplicateArray.length).not.toBe(0); // check if the duplicate array is empty or not, if it is empty then the dropdown has multiple options otherwise it has duplicates



// })
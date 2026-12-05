// import {test,expect,Locator} from '@playwright/test';
// const baseURL = 'https://testautomationpractice.blogspot.com/';
// //1) Select option from the dropwdown (4 Ways)
// test.only("Select Option in Multi Select Dropdown", async ({page})=>{
//     await page.goto(baseURL);

//     const dropdownLocator : Locator = page.locator("#colors");

//  await dropdownLocator.selectOption(["Red", "Blue", "Green"]);// visible text
//  await dropdownLocator.selectOption([{value: "red"}, {value: "blue"}, {value: "green"}]);// by value
//  await dropdownLocator.selectOption([{index: 0}, {index: 1}, {index: 2}]);// by index   
// // await dropdownLocator.selectOption([{label: "Red"}, {label: "Blue"}, {label: "Green"}]);// by label (the label is not available in this case)


// await page.waitForTimeout(5000);
// })


// //Checking if the options are sorted or not 
// test("Check if the options are sorted or not", async ({page})=>{
//     await page.goto(baseURL);
//     const dropdownLocator : Locator = page.locator("#colors>option");

// const optionsContainer : Locator = page.locator("#colors > option");

// const list : string [] = (await optionsContainer.allTextContents()).map(text=>text.trim());
// const originalList : string[] = [...list];
// const sortedList : string[] = [...list].sort();

// console.log("Original List : ",originalList);
// console.log("Sorted List : ",sortedList);

// expect(originalList).not.toEqual(sortedList); // check if the original list is equal to the sorted list


// // // Because the sorted method is mutable we have to use the spread operator to create a new array and sort it, otherwise the original list will be sorted as well and the test will fail.
// // const sortedList3 : string[] = [...list].sort();
// // console.log("Sorted List 3 : ",sortedList3);
// // expect(originalList).toEqual(sortedList3); // check if the original list is equal to the sorted list 3  


// })
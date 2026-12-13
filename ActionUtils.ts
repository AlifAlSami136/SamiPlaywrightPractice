import { expect, Locator, Page } from '@playwright/test';
export class ActionUtils {
    constructor(private page: Page) {}
   
        async NavigateTo(url: string): Promise<void> {
            await this.page.goto(url);
        }  
        async ClickElement(locator: Locator): Promise<void> {
            await locator.click();
        } 
        async EnterText(locator: Locator, text: string): Promise<void> {
            await locator.fill(text);
        }
        async AssertElementVisible(locator: Locator): Promise<void> {
            expect(locator).toBeVisible();
        }       
        async AssertElementNotVisible(locator: Locator): Promise<void> {
            await expect(locator).not.toBeVisible();
        }
        async AssertElementText(locator: Locator, expectedText: string): Promise<void> {
            await expect(locator).toHaveText(expectedText);
        }
        async AssertUrlMatches(expectedUrl: string): Promise<void> {
            await expect(this.page).toHaveURL(expectedUrl);
        }
        async CountElements(locator: Locator): Promise<number> {
           return locator.count();
        }

   }


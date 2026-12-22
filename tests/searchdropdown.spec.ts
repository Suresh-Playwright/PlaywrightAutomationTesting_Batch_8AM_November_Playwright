import {test,expect} from '@playwright/test'

test("Search DropDowns",async({page})=>{


    await page.goto("https://techwithsuresh.lovable.app/test#dropdowns");

    const searchBox= page.locator("#test-searchable-input");
    await searchBox.fill("Selenium")

    const option = page.getByTestId("test-searchable-list")

    await option.getByText('Selenium',{exact:true}).click();
    await page.waitForTimeout(3000);
})
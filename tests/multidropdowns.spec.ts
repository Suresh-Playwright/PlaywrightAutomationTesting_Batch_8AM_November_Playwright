import {test,expect} from '@playwright/test'

test("MultiSelect DropDowns",async({page})=>{


    await page.goto("https://techwithsuresh.lovable.app/test#dropdowns");

    const multitechnologies= page.locator("#test-multi-dropdown");
    await multitechnologies.selectOption(['Selenium','Playwright','Cypress'])
    await expect(multitechnologies).toHaveValues(['Selenium','Playwright','Cypress'])
    await page.waitForTimeout(3000)

})
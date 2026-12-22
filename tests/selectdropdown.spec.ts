import {test,expect} from '@playwright/test'
test("Handling Native / Select DropDowns",async({page})=>{

    await page.goto("https://techwithsuresh.lovable.app/test#dropdowns");

    const courseDropDown= page.locator("#test-course-dropdown");

    await courseDropDown.selectOption({index:3});

    // await expect(courseDropDown).toHaveValue('API Testing')

    await page.waitForTimeout(3000);






})
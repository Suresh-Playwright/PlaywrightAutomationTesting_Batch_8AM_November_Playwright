import {test,expect} from '@playwright/test'
test("Handle Tooltip",async({page})=>{

    await page.goto("https://techwithsuresh.lovable.app/test#tooltips");

     const information= page.getByTestId("test-tooltip-information");
    await expect(information).toHaveAttribute('title','Information tooltip content')

    // await information.hover();

    // const tooltip= page.locator("#tooltip-information");

    // await expect(tooltip).toBeVisible();
    // await expect(tooltip).toHaveText("Information tooltip content");



})
import {test,expect} from '@playwright/test'
test("Click Actions",async({page})=>{
    await page.goto("https://techwithsuresh.lovable.app/test#basic-actions");

    // Click on the Button

    await page.locator("#test-click-button").click();

    // Double Click on the Buttons

    await page.locator("#test-double-click-button").dblclick();

    // Right Click

    await page.getByTestId("test-context-area").click({button:'right'})


    // Number of Clicks

     await page.locator("#test-click-button").click({clickCount:2});


      await page.locator("#test-click-button").click({force:true});

       await page.locator("#test-click-button").click({timeout:5000});
       


})
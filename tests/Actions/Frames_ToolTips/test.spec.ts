import {test,expect} from '@playwright/test'

test("Iframes Tests",async({page})=>{

    await page.goto("https://techwithsuresh.lovable.app/test#frames");


    const frame= page.frameLocator("#test-iframe");
    const childframe= frame.frameLocator("#test-nested-iframe")




    await frame.locator("#iframe-input").fill("Test123");
    await frame.locator("#iframe-select").selectOption("Selenium");
    await frame.locator("#iframe-button").click()

    //await childframe.locator;

})
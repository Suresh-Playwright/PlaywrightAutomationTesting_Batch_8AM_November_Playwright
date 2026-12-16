import {test,expect} from '@playwright/test'

test("TextBox Actions",async({page})=>{

    await page.goto("https://techwithsuresh.lovable.app/test#forms");

    await page.locator("#test-input-text").fill("Suresh A");
    // Type Charcter by character 

    await page.locator("#test-input-email").pressSequentially("demo@gmail.com",{delay:100})
     await page.locator("#test-input-text").clear();

     // Get Entered value

     console.log(  await page.locator("#test-input-email").inputValue() )

})
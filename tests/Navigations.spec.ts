import {test,expect} from '@playwright/test'
test('Browser Navigation' , async({page})=>{

    // Open the application

    await page.goto("https://techwithsuresh.lovable.app/test");

    // Get the Current URL

    console.log(await page.url());

    // Get Page title

    console.log(await page.title());

    await page.goto("https://www.google.com/")
    // Refresh

    await page .reload();

    // Navigate backward

    await page.goBack();

    // Navigate forward

    await page.goForward();
    
})
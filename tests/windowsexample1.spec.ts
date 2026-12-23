import {test,expect} from '@playwright/test'

test('Handle new Tab',async({page,context})=>{

    await page.goto("https://techwithsuresh.lovable.app/test#windows");
    // Wait for  new Page and click the Link

    const newPagePromise= context.waitForEvent('page');
    await page.getByRole('button',{name:'Open New Tab'}).click();
    const newPage=await newPagePromise;

    // Perform Actions in newTab
    await newPage.waitForLoadState();

    console.log('New Tab URL:',newPage.url())
    console.log("New Tab Title:",newPage.title())

    await newPage.getByTestId('popup-action').click();
    await newPage.getByTestId('popup-close').click();




})
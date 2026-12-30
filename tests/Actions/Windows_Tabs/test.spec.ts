import { test,expect} from '@playwright/test'

test('Handle New Tab',async({page,context})=>{


    await page.goto("https://techwithsuresh.lovable.app/test#windows");

    // Wait for the new Page and Click the link

    const newTabStore=page.waitForEvent('popup');
    //  const newTabStore=context.waitForEvent('page');

    await page.getByTestId('test-open-new-tab').click();

    const newTab= await newTabStore;

    await newTab.getByTestId('popup-action').click()



});
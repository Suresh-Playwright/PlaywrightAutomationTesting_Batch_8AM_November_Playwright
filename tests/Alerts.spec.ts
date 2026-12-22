import {test,expect} from '@playwright/test'

test('Handle Alert',async({page})=>{

    page.on('dialog',async dialog=>{

        console.log(dialog.message())
        await dialog.accept("TechWithSuresh");
        //await dialog.dismiss();
    })

    await page.goto("https://techwithsuresh.lovable.app/test#alerts");
    await page.getByTestId('test-prompt-button').click()
    // await page.locator("#test-alert-button").click();
    // await page.waitForTimeout(3000)
    //await expect(page.getByTestId('test-dialog-result')).toHaveText('Alert closed');


})
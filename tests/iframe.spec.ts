import {test,expect} from '@playwright/test'
test('Handle Frame',async({page})=>{

   // Page = Parent Page
    await page.goto("https://techwithsuresh.lovable.app/test#frames");
    await page.waitForTimeout(3000)
    const frame= page.frameLocator("#test-iframe");

    // frame ==== Child Page for the Iframe
   await frame.locator('#iframe-input').fill("Suresh A")
   await page.waitForTimeout(3000)
   await frame.locator('#iframe-select').selectOption('Playwright');
   await page.waitForTimeout(3000)
   await frame.getByTestId('iframe-button').click()
   await page.waitForTimeout(3000)




})
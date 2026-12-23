import {test,expect} from '@playwright/test'

test('Nested Iframes',async({page})=>{
      // Page = Parent Page
    await page.goto("https://techwithsuresh.lovable.app/test#frames");
    await page.waitForTimeout(3000)
    const Parentframe= page.frameLocator("#test-iframe");
    const Childframe=Parentframe.frameLocator('#test-nested-iframe');

   await Childframe.locator('#iframe-input').fill("Suresh A")

   await Childframe.locator('#iframe-select').selectOption('Playwright');
   
   await Childframe.getByTestId('iframe-button').click()
   await page.waitForTimeout(3000)


})
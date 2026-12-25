import {test,expect} from '@playwright/test'

test("CheckBox & Radio Buttons",async({page})=>{
   await page.goto("https://techwithsuresh.lovable.app/test#checkboxes-radios");

   await page.locator('#test-single-checkbox').check();
   await page.locator('#test-single-checkbox').uncheck()

   await page.getByTestId('test-experience-fresher').check();



})
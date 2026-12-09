import { test,chromium, expect } from "@playwright/test";

test("Browser Context- Playwright Architecture",async()=>{
    const browser = await chromium.launch({headless:false,slowMo:500,timeout:60000})
    const context= await browser.newContext();
    const page= await context.newPage();
   
    await page.goto("https://www.google.com")
   
    await expect(page).toHaveTitle(/Google/)

})

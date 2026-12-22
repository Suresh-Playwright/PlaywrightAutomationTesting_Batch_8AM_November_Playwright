import {test,expect} from '@playwright/test';

test('Mouse Actions',async({page})=>{


    await page.goto("https://techwithsuresh.lovable.app/test#mouse-actions");

    await page.locator('#test-hover-card').hover();

    await page.waitForTimeout(3000);

    await page.mouse.move(300,200);
       await page.waitForTimeout(3000);

    await page.mouse.wheel(0,500);
       await page.waitForTimeout(3000);

    
    await page.mouse.move(300,200);
       await page.waitForTimeout(3000);

    await page.mouse.down();
       await page.waitForTimeout(3000);

    await page.mouse.move(500,300);
       await page.waitForTimeout(3000);

    await page.mouse.up()

       await page.waitForTimeout(3000);

})
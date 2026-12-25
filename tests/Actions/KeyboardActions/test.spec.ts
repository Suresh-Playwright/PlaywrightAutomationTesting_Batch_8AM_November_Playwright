import {test,expect} from '@playwright/test'

test('Keyboard Actions example', async({page})=>{


    await page.goto("https://techwithsuresh.lovable.app/test#keyboard-actions");

    const input= page.locator("#test-keyboard-inputs");

    await input.press('3')
    await input.press('Tab')
    await input.press('Space')
    await input.press('Delete')

    await page.keyboard.press('Enter')

    await input.fill("Suresh");

    await input.press('Shift+Tab');



})
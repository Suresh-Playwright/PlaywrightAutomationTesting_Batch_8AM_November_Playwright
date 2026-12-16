import {test,expect} from '@playwright/test'

test("Keyboard Actions",async({page})=>{


    await page.goto("https://techwithsuresh.lovable.app/test#keyboard-actions");

    await page.locator("#test-keyboard-input").press('Enter')
    await page.locator("#test-keyboard-input").press('Tab')
    await page.locator("#test-keyboard-input").press('Escape')
    await page.locator("#test-keyboard-input").press("Control+A")
    await page.locator("#test-keyboard-input").press("Control+C")
    await page.locator("#test-keyboard-input").press("Control+V")
    await page.locator("#test-keyboard-input").press("ArrowDown");
    await page.locator("#test-keyboard-input").press("ArrowUp");
    await page.locator("#test-keyboard-input").press("Backspace");
    await page.locator("#test-keyboard-input").press("Delete");
    await page.locator("#test-keyboard-input").press("Home");
    await page.locator("#test-keyboard-input").press("End")
    await page.locator("#test-keyboard-input").press("Shift+Tab")




})
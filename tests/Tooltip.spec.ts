import {test,expect} from '@playwright/test'
test('Validate Tootpis',async({page})=>{


    await page.goto("https://techwithsuresh.lovable.app/test#tooltips");
    // Tootip Using title attribute
    const tooltip= page.getByTestId("test-tooltip-information");
    await expect(tooltip).toHaveAttribute('title','Information tooltip content');
    await tooltip.hover();

})
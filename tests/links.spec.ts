import {test,expect} from '@playwright/test'

test("Links",async({page})=>{


    await page.goto("https://techwithsuresh.lovable.app/test#links");
    // await page.getByRole('link',{name:'Normal Link'}).click();

    // await expect(page).toHaveURL(/basic-actions/);




 const externalLink = page.getByRole('link',{name:'External Link (Playwright docs)'});

 await expect(externalLink).toHaveAttribute('href',/playwright/);

 await externalLink.click()


})
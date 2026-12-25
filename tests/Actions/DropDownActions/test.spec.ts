import {test,expect} from '@playwright/test'

test("DropDown Actions",async({page})=>{
    await page.goto('https://techwithsuresh.lovable.app/test#dropdowns');

    const dropdown= page.locator('#test-course-dropdown');

    await dropdown.selectOption('Selenium');
    // await dropdown.selectOption({label:'Selenium'})
    // await dropdown.selectOption({index:6});

    const multidropdown= page.locator('#test-multi-dropdown');

    await multidropdown.selectOption(['Selenium','Playwright','Cypress']);



    // Search Dropdowns

    const searchabledropdown= page.locator('#test-searchable-input');

    await searchabledropdown.fill('Selenium')

    // Wait for matching Options

    const option= page.getByTestId('test-searchable-option-selenium');

    await expect(option).toBeVisible();

    await option.click()



})
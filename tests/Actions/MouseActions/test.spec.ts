import {test,expect} from '@playwright/test'

test("Mouse Actions example",async({page})=>{

    await page.goto("https://techwithsuresh.lovable.app/test#mouse-actions");
    // Mouse actions goes here

  
   // Right click on an element

 const element = page.getByTestId('test-mouse-area');
 await element.click({button:'right'});

 await element.click({button:'middle'});

 await element.click({button:'left'});

 // Hover on a particular element

 await page.getByRole('link',{name:'Checkboxes & Radio Buttons'}).hover();

 await page.mouse.down();
 await page.mouse.up();

 await page.getByRole('link',{name:'Drag & Drop'}).click();
 
 const source= page.locator('#test-drag-source');
 const target= page.locator('#test-drop-target');
 await source.dragTo(target);


 // Scroll to a particular elements

 await page.locator('#test-tab-overview').scrollIntoViewIfNeeded();




})
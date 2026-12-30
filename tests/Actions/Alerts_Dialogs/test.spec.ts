import {test,expect} from '@playwright/test'

test('Handle Alert Dialog',async({page})=>{
    
    await page.goto("https://techwithsuresh.lovable.app/test#alerts");
    
    page.once('dialog',async dialog=>{
        await dialog.accept("Suresh"); // ok
       // await dialog.dismiss()
    })
   

})
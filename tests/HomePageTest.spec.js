const { test, expect } = require('@playwright/test');

test('Home Page',async ({page})=>{

   await page.goto('https://www.demoblaze.com/index.html');
    await page.setViewportSize({width:1280, height:720});

   const pageTitle=await page.title();
    console.log('Page title is:', pageTitle);

    await expect(page).toHaveTitle('STORE');

    const pageURL=await page.url();
    console.log('Page URL is:',pageURL);

    await expect(page).toHaveURL('https://www.demoblaze.com/index.html');

    await page.waitForTimeout(5000); 
    await page.close();

} )

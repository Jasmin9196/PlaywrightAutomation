const { test, expect } = require('@playwright/test');

test.skip('Alert with OK', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');
  

  // Enable alert handling
  page.on('dialog', async dialog => {
    // Verify type of dialog
     expect(dialog.type()).toContain('alert');   
    
    // verify message of alert
    expect(dialog.message()).toContain('I am an alert box!');
    
    //click on alert ok button
    await dialog.accept();
  });
 
  // Click on Trigger an alert button
   await page.click('//button[normalize-space()="Alert"]');
});



test.skip('Confirm Alert with OK and Cancel', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');
  
    // Enable alert handling
    page.on('dialog', async dialog => {
      // Verify type of dialog
       expect(dialog.type()).toContain('confirm');   
      
      // verify message of alert
      expect(dialog.message()).toContain('Press a button!');
      
      //click on alert ok button
      await dialog.accept();
    });
     // Click on Trigger an alert button
     await page.click('//button[normalize-space()="Confirm Box"]');

    // Verify message displayed after clicking on OK button
    await expect(page.locator('//p[@id="demo"]')).toHaveText('You pressed OK!')

  });
  


test('Prompt Alert', async ({ page }) => {
 
  
    await page.goto('https://testautomationpractice.blogspot.com/');
  
    // Enable alert handling
    page.on('dialog', async dialog => {
      // Verify type of dialog
       expect(dialog.type()).toContain('prompt');   
      
      // verify message of alert
      expect(dialog.message()).toContain('Please enter your name:');
      
      //Verify Default Input Value
      expect(dialog.defaultValue()).toContain('Harry Potter');

      // Click on OK Button with any value
      await dialog.accept('Jasmin');
    });
     // Click on Trigger an alert button
     const target = page.locator('#promptBtn');
     await target.scrollIntoViewIfNeeded();
     await target.click();

    // Verify message displayed after clicking on OK button
    await expect(page.locator('//p[@id="demo"]')).toHaveText('Hello Jasmin! How are you today?')
    await page.waitForTimeout(5000);

  });
  
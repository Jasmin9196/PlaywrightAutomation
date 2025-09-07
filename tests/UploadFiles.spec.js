// Reference : https://playwright.dev/docs/input#upload-files

const {test, expect}=require('@playwright/test')

test('Single File',async ({page})=>{

    await page.goto('https://www.foundit.in/');

    await page.waitForSelector('.mqfihd-upload');
    await page.locator('.mqfihd-upload').click()
    
    //Upload file
    await page.locator('#file-upload').setInputFiles('tests/uploadFiles/testfile1.pdf');
    
    await page.waitForTimeout(5000); 

})

test.only('Multiple Files',async ({page})=>{

    await page.goto('https://davidwalsh.name/demo/multiple-file-upload.php');
       
    //upload multiple files
    await page.waitForTimeout(3000);
    await page.locator('#filesToUpload')
                 .setInputFiles(['tests/UploadFiles/Screenshot 2025-08-16 113225.png', 
                    'tests/UploadFiles/Screenshot 2025-08-16 230951.png']);

    await page.waitForTimeout(3000); 
       
    expect(await page.locator('#fileList li:nth-child(1)')).toHaveText('Screenshot 2025-08-16 113225.png')
    expect(await page.locator('#fileList li:nth-child(2)')).toHaveText('Screenshot 2025-08-16 230951.png')
   
    // Remove all the selected files
    await page.locator('#filesToUpload').setInputFiles([]);
    await page.waitForTimeout(3000);
    expect(await page.locator('#fileList li:nth-child(1)')).toHaveText('No Files Selected')
    await page.waitForTimeout(5000);
})
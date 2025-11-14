const{test,expect}=require('@playwright/test');
test('Color Scheme Emulation Test',async({page})=>{
    await page.goto('https://www.google.com');

    // Emulate Dark Mode
    await page.emulateMedia({ colorScheme: 'dark' });
    console.log('Dark Mode Emulated');
});
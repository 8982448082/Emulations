const{test,expect}=require('@playwright/test');

test.use({
  locale: 'en-US',
  timezoneId: 'Asia/Kolkata',
});
// test.use({viewport:{width:1280,height:720}});   // This will override the viewport for all tests in this file

test('Emulation Test',async({page})=>{

    await page.goto('https://www.google.com');
});
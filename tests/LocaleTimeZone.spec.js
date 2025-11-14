const{test,expect}=require('@playwright/test');

test.use({
  locale: 'en-US',
  timezoneId: 'Asia/Kolkata',
});

test('locale Timezone',async({page})=>{
    await page.goto('https://www.google.com');


    console.log(await page.evaluate(() => new Date().toString()));

});
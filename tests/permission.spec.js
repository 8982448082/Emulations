const{test,expect}=require('@playwright/test');

test.beforeEach(async ({ context }) => {
  // Runs before each test and signs in each page.
  await context.grantPermissions(['notifications'], { origin: 'https://www.google.com' });
});

test('Permission Test',async({page})=>{

    await page.goto('https://www.google.com');

    // Library
//await context.clearPermissions();   // Clears all the granted permissions for the browser context

});
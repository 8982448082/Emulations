const { test, expect } = require('@playwright/test');

test('Geolocation Example in Playwright JS', async ({ browser }) => {
  // 1️⃣ Create context with mocked location and permission
  const context = await browser.newContext({
    geolocation: { latitude: 28.6139, longitude: 77.2090 },  // New Delhi
    permissions: ['geolocation']   // auto allow location popup
  });

   // 5 seconds

  const page = await context.newPage();
  await page.goto('https://www.google.com/maps');
  await page.waitForTimeout(5000);

  // 2️⃣ Get the geolocation from inside the browser
  const position = await page.evaluate(() => {
    return new Promise((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(
        pos => resolve({
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude
        }),
        err => reject(err)
      );
    });
  });

  // 3️⃣ Print the location
  console.log("Latitude:  ", position.latitude);
  console.log("Longitude: ", position.longitude);
});

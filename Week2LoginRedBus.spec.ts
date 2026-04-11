import  { test, chromium, firefox, webkit } from "@playwright/test"

import { defineConfig } from '@playwright/test';

export default defineConfig({
  use: {
    video: 'on', // options: 'on', 'retain-on-failure', 'off'
    screenshot: 'on', // optional, for screenshots
    trace: 'on',      // optional, for detailed trace viewer
  },
});

test ('Load Red Bus in an Edge ', async()=> {
    const browser= await chromium.launch({headless : false })
    const browserContext = await browser.newContext()
    const page = await browserContext.newPage()
    await page.goto("https://www.redbus.in") 
}
)

test ('Load Flipkart in a Firefox ', async()=> {
    const browser1= await webkit.launch({headless : false})
    const browserContext1 = await browser1.newContext()
    const page1 = await browserContext1.newPage()
    await page1.goto("https://www.google.com") 
}
)

// test('Load Red Bus in an Edge ', async ({page})=> {
//     await page.goto("https://www.redbus.in")
// }
// )

// test(' Load Flipkart in a Firefox ', async ({page})=> {
//     await page.goto("https://www.flipkart.com")
// }
// )
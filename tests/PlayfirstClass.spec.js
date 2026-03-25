import{test} from '@playwright/test';
import { log } from 'console';

test.only('Launching the URL',async ({page}) => {
    await page.goto('https://www.amazon.in');
    await page.waitForTimeout(2000);
    console.log(await page.title());
   console.log(await page.url());
    await page.goto('https://www.instagram.com');
    await page.waitForTimeout(2000);
    await page.goBack();
    await page.goForward();
    await page.reload();
    await page.screenshot({path :'Playwright.png'});   // Syntax for screenshot
   
    
});

// headed     -> UI is visible    -> In local
// headless   -> UI is not visible. Faster compared to headed -> in CICD

test('REcording the video',async ({browser}) => {
    // browser   -> entire browser session(chrome,firefox...)
    // context   -> a window in a browser
    // page      -> a tab in a window

    const context = await browser.newContext({
        recordVideo:{
            dir :'recordvideo/'
        }
    });
    const page = await context.newPage();
    //  const context1 = await browser.newContext();
    //  const page1 = await context1.newPage();
    await page.goto('https://www.amazon.in');   
    // await page1.goto('https://www.facebook.com');

    await page.waitForTimeout(2000);



})

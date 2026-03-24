import{test} from '@playwright/test';

test('Launching the URL',async ({page}) => {
    await page.goto('https://www.amazon.in');
    await page.waitForTimeout(2000);
    await page.goto('https://www.instagram.com');
    await page.waitForTimeout(2000);
    await page.goBack();
    await page.goForward();
    await page.reload();
    await page.screenshot({path :'Playwright.png'});   // Syntax for screenshot
});

// headed     -> UI is visible    -> In local
// headless   -> UI is not visible. Faster compared to headed -> in CICD

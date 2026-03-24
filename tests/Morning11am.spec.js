// SreeenShot
// ScreenRecord
// locators


import{test} from '@playwright/test';

test('ScreenShot',async ({page}) => {
    await page.goto('https:www.facebook.com');
    // await page.screenshot({path:'File1.png'});
})

test('REcording the video',async ({page}) => {
    // page     -> single tab in a window
    // context  -> it is a seperate window
    // const context = await browser.newContext({
    //   recordVideo:{
    //     dir:'videos/'
    //   }  
    // });
    // const page = await context.newPage();
    await page.goto('https:www.facebook.com');
      await page.waitForTimeout(3000);
    await page.goto('https://www.instagram.com');
  
    // console.log(await page.url());
    // console.log(await page.title());

    await page.goForward();
    await page.goBack();
    await page.reload();

    // const context2 = await browser.newContext();
    // const page12 = await context2.newPage();
    // await page12.goto('https:www.instagram.com');
    // await page12.waitForTimeout(6000);

})

// Locators -> To locate the web element

// 1. ID    -> # ->unique -> Fastest locator
// 2. class -> .
// 3. xpath ->
// 4. css   -> 

// DOM -> Document Object Model  -> ctrl+shift+i

// pink     -> tagname
// orange   -> attribute 
// blue     -> attribute value
// black    -> text

test('Locating the elements',async ({page}) => {
    await page.goto('https://www.amazon.in');
    // const searchBox=await page.locator('input#twotabsearchtextbox');
    // await searchBox.fill('iphones');
    

//    await page.locator('input#twotabsearchtextbox').fill('iphones');

    await page.fill('input#twotabsearchtextbox','iphones');
    await page.click('input#nav-search-submit-button');
    await page.waitForTimeout(3000);
})
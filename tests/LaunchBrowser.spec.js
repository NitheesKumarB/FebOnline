import{test} from '@playwright/test';


// HEADLESS -> UI is not visible
// HEADED   -> UI is visible

// --> --headed
// --> --project=chromium/firefox/webkit
test('Launch the Facebook url',async ({page}) => {
    await page.goto('https://www.facebook.com');
    await page.waitForTimeout(3000);
    console.log(await page.url());
    console.log(await page.title());

  //  await page.screenshot({path : 'ScreenShot.png'});

})
// context   -> A window
// page      -> A Tab

test('Recording the video',async ({page}) => {
//   const context = await browser.newContext({
//     recordVideo :{dir : 'videos/'}
//   }); 
//   const page = await context.newPage(); 
  await page.goto('https://www.facebook.com');
    await page.waitForTimeout(3000);
    console.log(await page.url());
    console.log(await page.title());

    await page.goForward();
    await page.goBack();
    await page.reload();
})


// DOM -> Document Object Model  -> ctrl+shift+i
// pink     -> Tagname
// orange   -> Attribute
// blue     -> Att. Value
// black    -> text

// Locators 
// ID ->   # ->Fastest locator
// Class-> .
// [name='']
// CSS Selector
// Xpath

test('Login Functionality',async({page}) =>{
    await page.goto('https://www.facebook.com');
    // page.locator -> to find the element
  //  let username= await page.locator('#_R_1h6kqsqppb6amH1_');
  //  await username.fill('nithees');
    await page.fill('#_R_,1h6kqsqppb6amH1_','nithees');
    await page.fill('[name="pass"] ','qwertg');
    await page.click('[aria-label="Log in"]');

   await page.waitForTimeout(3000);

})

// toBeVisible()
// toHaveText()
// toContainText()
// toHaveUrl()
// toHaveCount()
// toBeEnabled()
// toBeDisabled()


test('Handling DropDown',async ({page}) => {
  // Tagname => Select
  await page.goto('https://www.testautomationcentral.com/demo/dropdown.html');
  // await page.pause();
  // selectOption -> to handle dropdown
  // await page.selectOption('div[id="simple-dropdown"] >select[class="form-select block w-full mt-1"]','Option 2');

  // -----SIMPLE DROPDOWN----
  // await page.selectOption('div[id="simple-dropdown"] >select[class="form-select block w-full mt-1"]',{value : 'option3'});
  // await page.selectOption('div[id="simple-dropdown"] >select[class="form-select block w-full mt-1"]',{label :'Option 2'});
  // await page.selectOption('div[id="simple-dropdown"] >select[class="form-select block w-full mt-1"]',{index : 1});

  //----MULTIPLE DROPDOWN
  await page.getByRole('button', { name: 'Multi-Select' }).click();
  await page.selectOption('[class="form-multiselect block w-full mt-1"]',['Option 3','Option 4','Option 5']);
  await page.waitForTimeout(5000);

})

// getByText
// getByTestId
// getByPlaceholder
// getByAltText
// getByTitle
// getByRole
// getByLabel


// Alert -> Popup -> 3 types 
// simple  -> ONLY HAVE OK BUTTON
// confirm -> ok and cancel
// prompt  -> text box

test.skip('Popup handling',async ({page}) => {

  // page.on(for all) -> to handle js popup 
  // page.once(for only one) -> to handle js popup

  page.on('dialog',(dailog)=>{
       console.log(dailog.message());
       console.log(dailog.type());   
       dailog.accept();  // for ok
      //  dailog.dismiss // for cancel
      //  dailog.accept('text')  // for prompt
  })
  await page.goto('https://demoqa.com/alerts');
  await page.click('#confirmButton');
  await page.waitForTimeout(3000);

})


// Frames  -> it like a page inside another page
// that has seperate HTML tag
// tagname -> iframe

test.skip('handling iframes',async ({page}) => {
  await page.goto('https://www.globalsqa.com/demo-site/frames-and-windows/');
  await page.click('li#iFrame');

  // page.frame --> older method

  // const frame1 = await page.frame('[name="globalSqa"]');
  await page.frameLocator('[name="globalSqa"]').locator('span#current_filter').hover();
  await page.waitForTimeout(7000);
  // await frame1.locator('[class="breadcrumb"] >a[title="Trainings"]').click();

  // page.framelocator -> new method

 // page.frames() -> count how many frames
  // await page.click('span#current_filter');

  //  ------MOUSE ACTIONS-----
  // page.hover() -> for mouse over to elements ;
  // page.dblclick() -> double click the elements
  // page.draganddrop() -> for drag and drop the elements
  // page.click({button : 'right'}) -> for context click 
  //  ---- KEYBOARD ACTIONS----
  // page.keyboard.type('nithees');
  // page.keyboard.press('Control + c')



  const [newTab] = await Promise.all([
    page.waitForEvent('download'),
    page.click('#loginBtn')
    // page.fill('#username','werty')
  ])
})


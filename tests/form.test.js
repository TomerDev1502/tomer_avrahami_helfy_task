const { chromium } = require('playwright');
const FormPage    = require('../pages/FormPage');
const ThankYouPage = require('../pages/ThankYouPage');
const formData    = require('../data/formData');

const TARGET_URL = 'https://test.netlify.app/';

async function runTest() {
  const browser = await chromium.launch({ headless: true });
  const page    = await browser.newPage();

  try {
    console.log(`Navigating to ${TARGET_URL}`);
    await page.goto(TARGET_URL, { waitUntil: 'networkidle' });

    const formPage = new FormPage(page);
    await formPage.fillForm(formData);
    await formPage.takeScreenshot();
    await formPage.submit();

    const thankYouPage = new ThankYouPage(page);
    await thankYouPage.waitForLoad();

    console.log('Reached thank you page!');
    return true;

  } catch (error) {
    console.error('Test failed:', error);
    return false;

  } finally {
    await browser.close();
  }
}

runTest().then((success) => {
  console.log('Result:', success);
  if (!success) process.exit(1);
});

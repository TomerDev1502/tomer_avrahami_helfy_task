const { chromium } = require('playwright');
const path = require('path');

const TARGET_URL = 'https://test.netlify.app/';
const SCREENSHOT_PATH = path.join(__dirname, 'screenshots', 'before-submit.png');

const formData = {
  name: 'Jane Smith',
  email: 'jane.smith@example.com',
  phone: '555-867-5309',
  company: 'Acme Corporation',
  website: 'https://acme.example.com',
  employees: '51-500',
};

async function runAutomation() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  try {
    console.log(`Navigating to ${TARGET_URL}`);
    await page.goto(TARGET_URL, { waitUntil: 'networkidle' });

    await page.locator('#name').fill(formData.name);
    await page.locator('#email').fill(formData.email);
    await page.locator('#phone').fill(formData.phone);
    await page.locator('#company').fill(formData.company);
    await page.locator('#website').fill(formData.website);

    // Bonus: change Number of Employees from default (1-10) to 51-500
    await page.locator('#employees').selectOption(formData.employees);

    console.log('Taking screenshot before submitting the form...');
    await page.screenshot({ path: SCREENSHOT_PATH, fullPage: true });
    console.log(`Screenshot saved to ${SCREENSHOT_PATH}`);

    await page.getByRole('button', { name: 'Request a call back' }).click();

    await page.waitForURL('**/thank-you**');
    const heading = await page.locator('h1').textContent();

    if (heading?.includes('Thank You')) {
      console.log('Reached thank you page!');
    } else {
      throw new Error(`Unexpected thank-you heading: ${heading}`);
    }

    return true;
  } catch (error) {
    console.error('Automation failed:', error);
    return false;
  } finally {
    await browser.close();
  }
}

runAutomation().then((success) => {
  console.log('Result:', success);
  if (!success) process.exit(1);
});

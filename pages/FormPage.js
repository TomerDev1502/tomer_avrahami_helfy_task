const path = require('path');
const SCREENSHOT_PATH = path.join(__dirname, '..', 'screenshots', 'before-submit.png');

class FormPage {
  constructor(page) {
    this.page = page;

    // Selectors
    this.nameInput     = page.locator('#name');
    this.emailInput    = page.locator('#email');
    this.phoneInput    = page.locator('#phone');
    this.companyInput  = page.locator('#company');
    this.websiteInput  = page.locator('#website');
    this.employeesSelect = page.locator('#employees');
    this.submitButton  = page.getByRole('button', { name: 'Request a call back' });
  }

  async fillForm(data) {
    await this.nameInput.fill(data.name);
    await this.emailInput.fill(data.email);
    await this.phoneInput.fill(data.phone);
    await this.companyInput.fill(data.company);
    await this.websiteInput.fill(data.website);
    await this.employeesSelect.selectOption(data.employees);
  }

  async takeScreenshot() {
    await this.page.screenshot({ path: SCREENSHOT_PATH, fullPage: true });
    console.log(`Screenshot saved to ${SCREENSHOT_PATH}`);
  }

  async submit() {
    await this.submitButton.click();
  }
}

module.exports = FormPage;

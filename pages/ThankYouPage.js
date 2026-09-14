class ThankYouPage {
  constructor(page) {
    this.page = page;

    // Selectors
    this.heading = page.getByRole('heading', { name: 'Thank You' });
  }

  async waitForLoad() {
    await this.page.waitForURL('**/thank-you**');
    await this.heading.waitFor();
  }
}

module.exports = ThankYouPage;

# Jones Automation Exercise

Playwright automation for the lead form at https://test.netlify.app/

## Setup

```bash
npm install
npx playwright install chromium
```

## Run

```bash
npm test
```

## What it does

1. Fills Name, Email, Phone, Company, and Website
2. Changes Number of Employees to `51-500`
3. Takes a screenshot before submit (`screenshots/before-submit.png`)
4. Clicks **Request a call back**
5. Logs `Reached thank you page!` when the thank-you page loads

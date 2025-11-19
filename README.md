Playwright Test Project

This project contains automated tests written using Playwright and Faker.js.
It includes examples of UI validation, error message handling, and environment-variable–based configuration.

1. Installation
    1.1 Clone the repository
   git clone https://github.com/prihhan/tallinn_learning_signin.git
   cd tallinn_learning_signin

    1.2 Install Node.js dependencies
   npm install

    1.3 Install Playwright browsers
(Required when running the project the first time after cloning)

  npx playwright install
  This installs Chromium, Firefox, and WebKit browsers used for testing.

2. Running Tests

Run all tests:
npx playwright test


3. Environment Variables
This project uses APP_URL as an environment variable to define the target application under test.

The tests reference it like this:
await page.goto(process.env.APP_URL);

4. GitHub Actions Configuration

The variable is passed from GitHub Secrets inside playwright.yml:

env:
APP_URL: ${{ secrets.APP_URL }}


To set this up:
Go to GitHub Repository
Navigate to Settings → Secrets and Variables → Actions
Click New Repository Secret

Add:

Name: APP_URL
Value: APP_URL=https://fe-delivery.tallinn-learning.ee/signin

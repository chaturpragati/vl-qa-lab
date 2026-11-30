# vl-qa-lab

Playwright test automation practice project. It tests a mock fleet-management web app (login, dashboard, assets, alerts, maintenance). The mock app uses fake data only.

## What is in here
- `app/` the mock web app under test
- `pages/` page objects (locators and actions for each page)
- `fixtures/` shared setup, including a pre-logged-in page
- `tests/` the tests, tagged `@smoke` and `@regression`
- `.github/workflows/tests.yml` runs the tests on every push

## Run it
```
npm install
npx playwright install chromium
npm test
```
Smoke suite only: `npm run test:smoke`
Regression suite only: `npm run test:regression`
Open the last report: `npm run report`

Demo login for the app: `demo.user` / `Password123!`

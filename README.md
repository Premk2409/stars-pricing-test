# Stars Pricing E2E Test Suite (`stars-pricing-test`)

Automated End-to-End testing suite built with Playwright and TypeScript for the Stars Pricing Management Platform.

## Architecture
- **Framework:** Playwright Test
- **Language:** TypeScript
- **Design Pattern:** Page Object Model (POM)
  - `pages/NavigationPage.ts`
  - `pages/ProductPricingPage.ts`
- **Coverage:** Multi-tenant isolation (`MCOM` vs `BCOM`), tab switching, view switching, and 3-tier price resolution verification.

## Running Tests
```bash
npm install
npx playwright install --with-deps chromium
npm test
# Run in UI Mode:
npx playwright test --ui
```

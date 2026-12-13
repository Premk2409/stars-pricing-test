import { test, expect } from '@playwright/test';
import { NavigationPage } from '../../pages/NavigationPage';
import { ProductPricingPage } from '../../pages/ProductPricingPage';

test.describe('Pricing End-to-End Verification', () => {
  let nav: NavigationPage;
  let productPage: ProductPricingPage;

  test.beforeEach(async ({ page }) => {
    nav = new NavigationPage(page);
    productPage = new ProductPricingPage(page);
    await nav.goto();
  });

  test('should load default view with standard base ticket price', async () => {
    await nav.selectView('DEFAULT');
    await expect(productPage.effectivePrice).toContainText('$49.50');
    await expect(productPage.sourceBadge).toContainText('Base Ticket Price');
  });

  test('should load current view with active promotion inherited from product', async () => {
    await nav.selectView('CURRENT');
    await expect(productPage.effectivePrice).toContainText('$34.99');
    await expect(productPage.sourceBadge).toContainText('Inherited from Product');
    await expect(productPage.promoDetails).toBeVisible();
    await expect(productPage.promoDetails).toContainText('PCN-2026-FALL-01');
  });

  test('should switch tenants and display Bloomingdales pricing context', async () => {
    await nav.switchTenant('BCOM');
    await expect(productPage.productTitle).toContainText('Aqua 100% Cashmere Crewneck Sweater');
    await expect(productPage.effectivePrice).toContainText('$148.50');
  });
});

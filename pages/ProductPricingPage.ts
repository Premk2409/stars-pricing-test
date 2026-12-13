import { Page, Locator } from '@playwright/test';

export class ProductPricingPage {
  readonly page: Page;
  readonly productTitle: Locator;
  readonly effectivePrice: Locator;
  readonly ticketPrice: Locator;
  readonly sourceBadge: Locator;
  readonly promoDetails: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productTitle = page.locator('.item-title');
    this.effectivePrice = page.locator('.price-amount');
    this.ticketPrice = page.locator('.ticket-amount');
    this.sourceBadge = page.locator('.source-badge');
    this.promoDetails = page.locator('.promo-details');
  }
}

import { Page, Locator } from '@playwright/test';

export class NavigationPage {
  readonly page: Page;
  readonly mcomButton: Locator;
  readonly bcomButton: Locator;
  readonly searchInput: Locator;
  readonly lookupButton: Locator;

  readonly defaultViewBtn: Locator;
  readonly currentViewBtn: Locator;
  readonly upcomingViewBtn: Locator;

  readonly productTab: Locator;
  readonly colorwayTab: Locator;
  readonly upcTab: Locator;

  constructor(page: Page) {
    this.page = page;
    this.mcomButton = page.locator('button:has-text("MCOM (Macy\'s)")');
    this.bcomButton = page.locator('button:has-text("BCOM (Bloomingdale\'s)")');
    this.searchInput = page.locator('.search-box input');
    this.lookupButton = page.locator('button:has-text("Lookup")');

    this.defaultViewBtn = page.locator('.segment-btn:has-text("Default")');
    this.currentViewBtn = page.locator('.segment-btn:has-text("Current")');
    this.upcomingViewBtn = page.locator('.segment-btn:has-text("Upcoming")');

    this.productTab = page.locator('button[role="tab"]:has-text("Product Pricing")');
    this.colorwayTab = page.locator('button[role="tab"]:has-text("Colorway Pricing")');
    this.upcTab = page.locator('button[role="tab"]:has-text("UPC Pricing")');
  }

  async goto() {
    await this.page.goto('/');
  }

  async switchTenant(tenant: 'MCOM' | 'BCOM') {
    if (tenant === 'MCOM') {
      await this.mcomButton.click();
    } else {
      await this.bcomButton.click();
    }
  }

  async searchProduct(productId: string) {
    await this.searchInput.fill(productId);
    await this.lookupButton.click();
  }

  async selectView(view: 'DEFAULT' | 'CURRENT' | 'UPCOMING') {
    if (view === 'DEFAULT') await this.defaultViewBtn.click();
    if (view === 'CURRENT') await this.currentViewBtn.click();
    if (view === 'UPCOMING') await this.upcomingViewBtn.click();
  }

  async selectTab(tab: 'PRODUCT' | 'COLORWAY' | 'UPC') {
    if (tab === 'PRODUCT') await this.productTab.click();
    if (tab === 'COLORWAY') await this.colorwayTab.click();
    if (tab === 'UPC') await this.upcTab.click();
  }
}

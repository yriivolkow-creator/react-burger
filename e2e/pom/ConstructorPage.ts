import type { Page, Locator } from '@playwright/test';

export class ConstructorPage {
  readonly page: Page;
  readonly title: Locator;
  readonly orderButton: Locator;
  readonly dialog: Locator;
  readonly closeButton: Locator;
  readonly bunSlotTop: Locator;
  readonly bunSlotBottom: Locator;
  readonly fillingTarget: Locator;
  readonly priceElement: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.getByText('Соберите бургер');
    this.orderButton = page.getByRole('button', { name: 'Оформить заказ' });
    this.dialog = page.getByRole('dialog');
    this.closeButton = page.getByRole('button', { name: 'Закрыть' });
    this.bunSlotTop = page.getByTestId('bun-slot-top');
    this.bunSlotBottom = page.getByTestId('bun-slot-bottom');
    this.fillingTarget = page.getByTestId('filling-target');
    this.priceElement = page.locator('p[class*="price"]').filter({ has: page.locator('svg') });
  }

  async goto() {
    await this.page.goto('/');
    await this.title.waitFor({ state: 'visible' });
  }

  async getIngredientCard(name: string): Promise<Locator> {
    return this.page.getByRole('button', { name: new RegExp(name) }).first();
  }

  async clickIngredient(name: string) {
    const card = await this.getIngredientCard(name);
    await card.click();
  }

  async dragBunToConstructor(bunName: string) {
    await this.page.evaluate((name) => {
      const cards = document.querySelectorAll('li[class*="ingredient_card"]');
      const bunSlot = document.querySelector('[data-testid="bun-slot-top"]');
      if (!bunSlot) return;

      for (const card of cards) {
        const textContent = card.textContent || '';
        if (textContent.includes(name)) {
          const dataTransfer = new DataTransfer();
          card.dispatchEvent(new DragEvent('dragstart', { bubbles: true, dataTransfer }));
          bunSlot.dispatchEvent(new DragEvent('dragover', { bubbles: true, dataTransfer }));
          bunSlot.dispatchEvent(new DragEvent('drop', { bubbles: true, dataTransfer }));
          break;
        }
      }
    }, bunName);
  }

  async dragFillingToConstructor(fillingName: string) {
    await this.page.evaluate((name) => {
      const cards = document.querySelectorAll('li[class*="ingredient_card"]');
      const fillingTarget = document.querySelector('[data-testid="filling-target"]');
      if (!fillingTarget) return;

      for (const card of cards) {
        const textContent = card.textContent || '';
        if (textContent.includes(name)) {
          const dataTransfer = new DataTransfer();
          card.dispatchEvent(new DragEvent('dragstart', { bubbles: true, dataTransfer }));
          fillingTarget.dispatchEvent(new DragEvent('dragover', { bubbles: true, dataTransfer }));
          fillingTarget.dispatchEvent(new DragEvent('drop', { bubbles: true, dataTransfer }));
          break;
        }
      }
    }, fillingName);
  }

  async setupAuthenticatedUser() {
    await this.page.addInitScript(() => {
      localStorage.setItem('accessToken', 'Bearer test-token');
      localStorage.setItem('refreshToken', 'test-refresh-token');
    });
  }

  async closeModal() {
    await this.closeButton.click();
  }

  async getConstructorFilling(): Promise<Locator> {
    return this.page.locator('[data-testid^="constructor-filling-"]');
  }

  async removeFilling() {
    const deleteButton = this.page.locator('.constructor-element__action');
    await deleteButton.click();
  }
}

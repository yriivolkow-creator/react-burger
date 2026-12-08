import { test, expect } from '@playwright/test';
import { ConstructorPage } from './pom/ConstructorPage';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

test.describe('Constructor Page', () => {
  let constructorPage: ConstructorPage;

  test.beforeEach(async ({ page }) => {
    // Route mocking using HAR files
    await page.routeFromHAR(join(__dirname, 'har/ingredients.har.json'), {
      url: '**/api/ingredients',
      update: false,
    });

    await page.routeFromHAR(join(__dirname, 'har/auth-user-unauthorized.har.json'), {
      url: '**/api/auth/user',
      update: false,
    });

    constructorPage = new ConstructorPage(page);
    await constructorPage.goto();
  });

  test('should display burger ingredients', async () => {
    await expect(constructorPage.title).toBeVisible();
    await expect(constructorPage.page.getByText('Краторная булка N-200i')).toBeVisible();
    await expect(
      constructorPage.page.getByText('Биокотлета из марсианской Магнолии')
    ).toBeVisible();
    await expect(constructorPage.page.getByText('Соус Spicy-X')).toBeVisible();
  });

  test('should open ingredient modal on click', async () => {
    await constructorPage.clickIngredient('Краторная булка N-200i');

    await expect(constructorPage.dialog).toBeVisible();
    await expect(constructorPage.page.getByText('Детали ингредиента')).toBeVisible();
    await expect(
      constructorPage.page.getByRole('heading', { name: 'Краторная булка N-200i' })
    ).toBeVisible();
  });

  test('should display ingredient details in modal', async () => {
    await constructorPage.clickIngredient('Биокотлета из марсианской Магнолии');

    await expect(constructorPage.dialog).toBeVisible();

    await expect(constructorPage.page.getByText('Калории,ккал')).toBeVisible();
    await expect(constructorPage.page.getByText('Белки, г')).toBeVisible();
    await expect(constructorPage.page.getByText('Жиры, г')).toBeVisible();
    await expect(constructorPage.page.getByText('Углеводы, г')).toBeVisible();

    await expect(constructorPage.page.getByText('4242')).toBeVisible();
    await expect(constructorPage.page.getByText('420')).toBeVisible();
  });

  test('should close modal on close button click', async () => {
    await constructorPage.clickIngredient('Краторная булка N-200i');
    await expect(constructorPage.dialog).toBeVisible();

    await constructorPage.closeModal();
    await expect(constructorPage.dialog).not.toBeVisible();
  });

  test('should drag bun to constructor', async () => {
    await constructorPage.dragBunToConstructor('Краторная булка');

    await expect(
      constructorPage.page.getByText(/Краторная булка N-200i.*верх/)
    ).toBeVisible({ timeout: 5000 });
  });

  test('should drag filling to constructor', async () => {
    await constructorPage.dragFillingToConstructor('Биокотлета');

    const filling = await constructorPage.getConstructorFilling();
    await expect(filling).toBeVisible({ timeout: 5000 });
  });

  test('should calculate total price correctly', async () => {
    await constructorPage.dragBunToConstructor('Краторная булка');
    await constructorPage.dragFillingToConstructor('Биокотлета');

    // Total: 1255 * 2 + 424 = 2934
    await expect(constructorPage.page.getByText('2934')).toBeVisible({ timeout: 5000 });
  });

  test('should enable order button when bun and fillings are added', async () => {
    await expect(constructorPage.orderButton).toBeDisabled();

    await constructorPage.dragBunToConstructor('Краторная булка');
    await constructorPage.dragFillingToConstructor('Биокотлета');

    await expect(constructorPage.orderButton).toBeEnabled({ timeout: 5000 });
  });
});

test.describe('Constructor Page - Order flow with auth', () => {
  let constructorPage: ConstructorPage;

  test.beforeEach(async ({ page }) => {
    // Route mocking using HAR files
    await page.routeFromHAR(join(__dirname, 'har/ingredients.har.json'), {
      url: '**/api/ingredients',
      update: false,
    });

    await page.routeFromHAR(join(__dirname, 'har/auth-user.har.json'), {
      url: '**/api/auth/user',
      update: false,
    });

    await page.routeFromHAR(join(__dirname, 'har/orders.har.json'), {
      url: '**/api/orders',
      update: false,
    });

    constructorPage = new ConstructorPage(page);
    await constructorPage.setupAuthenticatedUser();
    await constructorPage.goto();
  });

  test('should open order modal when clicking order button with auth', async () => {
    await constructorPage.dragBunToConstructor('Краторная булка');
    await constructorPage.dragFillingToConstructor('Биокотлета');

    await expect(constructorPage.orderButton).toBeEnabled({ timeout: 5000 });
    await constructorPage.orderButton.click();

    await expect(constructorPage.dialog).toBeVisible({ timeout: 10000 });
    await expect(constructorPage.page.getByText('12345')).toBeVisible();
  });

  test('should close order modal on close button', async () => {
    await constructorPage.dragBunToConstructor('Краторная булка');
    await constructorPage.dragFillingToConstructor('Биокотлета');

    await expect(constructorPage.orderButton).toBeEnabled({ timeout: 5000 });
    await constructorPage.orderButton.click();

    await expect(constructorPage.dialog).toBeVisible({ timeout: 10000 });

    await constructorPage.closeModal();
    await expect(constructorPage.dialog).not.toBeVisible();

    await expect(
      constructorPage.bunSlotTop.getByText('Перетащите булку сюда')
    ).toBeVisible();
  });

  test('should remove filling from constructor', async () => {
    await constructorPage.dragFillingToConstructor('Биокотлета');

    const filling = await constructorPage.getConstructorFilling();
    await expect(filling).toBeVisible({ timeout: 5000 });

    await constructorPage.removeFilling();

    await expect(
      constructorPage.page.getByText('Перетащите начинку сюда')
    ).toBeVisible({ timeout: 5000 });
  });
});

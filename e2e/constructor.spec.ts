import { test, expect } from '@playwright/test';

test.describe('Constructor Page', () => {
  test('should display burger ingredients', async ({ page }) => {
    // Mock ingredients API
    await page.route('**/api/ingredients', async (route) => {
      await route.fulfill({
        body: JSON.stringify({
          success: true,
          data: [
            {
              _id: '643d69a5c3f7b9001cfa093c',
              name: 'Краторная булка N-200i',
              type: 'bun',
              proteins: 80,
              fat: 24,
              carbohydrates: 53,
              calories: 420,
              price: 1255,
              image: 'https://code.s3.yandex.net/react/code/bun-02.png',
              image_mobile: 'https://code.s3.yandex.net/react/code/bun-02-mobile.png',
              image_large: 'https://code.s3.yandex.net/react/code/bun-02-large.png',
              __v: 0,
            },
            {
              _id: '643d69a5c3f7b9001cfa0941',
              name: 'Биокотлета из марсианской Магнолии',
              type: 'main',
              proteins: 420,
              fat: 142,
              carbohydrates: 242,
              calories: 4242,
              price: 424,
              image: 'https://code.s3.yandex.net/react/code/meat-01.png',
              image_mobile: 'https://code.s3.yandex.net/react/code/meat-01-mobile.png',
              image_large: 'https://code.s3.yandex.net/react/code/meat-01-large.png',
              __v: 0,
            },
            {
              _id: '643d69a5c3f7b9001cfa0942',
              name: 'Соус Spicy-X',
              type: 'sauce',
              proteins: 30,
              fat: 20,
              carbohydrates: 40,
              calories: 30,
              price: 90,
              image: 'https://code.s3.yandex.net/react/code/sauce-02.png',
              image_mobile: 'https://code.s3.yandex.net/react/code/sauce-02-mobile.png',
              image_large: 'https://code.s3.yandex.net/react/code/sauce-02-large.png',
              __v: 0,
            },
          ],
        }),
        contentType: 'application/json',
      });
    });

    await page.goto('/');
    await page.waitForSelector('text=Соберите бургер');

    await expect(page.getByText('Соберите бургер')).toBeVisible();
    await expect(page.getByText('Краторная булка N-200i')).toBeVisible();
    await expect(page.getByText('Биокотлета из марсианской Магнолии')).toBeVisible();
    await expect(page.getByText('Соус Spicy-X')).toBeVisible();
  });

  test('should open ingredient modal on click', async ({ page }) => {
    await page.route('**/api/ingredients', async (route) => {
      await route.fulfill({
        body: JSON.stringify({
          success: true,
          data: [
            {
              _id: '643d69a5c3f7b9001cfa093c',
              name: 'Краторная булка N-200i',
              type: 'bun',
              proteins: 80,
              fat: 24,
              carbohydrates: 53,
              calories: 420,
              price: 1255,
              image: 'https://code.s3.yandex.net/react/code/bun-02.png',
              image_mobile: 'https://code.s3.yandex.net/react/code/bun-02-mobile.png',
              image_large: 'https://code.s3.yandex.net/react/code/bun-02-large.png',
              __v: 0,
            },
          ],
        }),
        contentType: 'application/json',
      });
    });

    await page.goto('/');
    await page.waitForSelector('text=Соберите бургер');

    // Click on ingredient card button
    const ingredientButton = page.getByRole('button', {
      name: /Краторная булка N-200i/,
    });
    await ingredientButton.first().click();

    // Modal should be visible
    await expect(page.getByRole('dialog')).toBeVisible();
    await expect(page.getByText('Детали ингредиента')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Краторная булка N-200i' })).toBeVisible();
  });

  test('should display ingredient details in modal', async ({ page }) => {
    await page.route('**/api/ingredients', async (route) => {
      await route.fulfill({
        body: JSON.stringify({
          success: true,
          data: [
            {
              _id: '643d69a5c3f7b9001cfa0941',
              name: 'Биокотлета из марсианской Магнолии',
              type: 'main',
              proteins: 420,
              fat: 142,
              carbohydrates: 242,
              calories: 4242,
              price: 424,
              image: 'https://code.s3.yandex.net/react/code/meat-01.png',
              image_mobile: 'https://code.s3.yandex.net/react/code/meat-01-mobile.png',
              image_large: 'https://code.s3.yandex.net/react/code/meat-01-large.png',
              __v: 0,
            },
          ],
        }),
        contentType: 'application/json',
      });
    });

    await page.goto('/');
    await page.waitForSelector('text=Соберите бургер');

    const ingredientButton = page.getByRole('button', {
      name: /Биокотлета из марсианской Магнолии/,
    });
    await ingredientButton.first().click();

    await expect(page.getByRole('dialog')).toBeVisible();

    // Check nutrition info is displayed
    await expect(page.getByText('Калории,ккал')).toBeVisible();
    await expect(page.getByText('Белки, г')).toBeVisible();
    await expect(page.getByText('Жиры, г')).toBeVisible();
    await expect(page.getByText('Углеводы, г')).toBeVisible();

    // Check specific values for this ingredient
    await expect(page.getByText('4242')).toBeVisible();
    await expect(page.getByText('420')).toBeVisible();
  });

  test('should close modal on close button click', async ({ page }) => {
    await page.route('**/api/ingredients', async (route) => {
      await route.fulfill({
        body: JSON.stringify({
          success: true,
          data: [
            {
              _id: '643d69a5c3f7b9001cfa093c',
              name: 'Краторная булка N-200i',
              type: 'bun',
              proteins: 80,
              fat: 24,
              carbohydrates: 53,
              calories: 420,
              price: 1255,
              image: 'https://code.s3.yandex.net/react/code/bun-02.png',
              image_mobile: 'https://code.s3.yandex.net/react/code/bun-02-mobile.png',
              image_large: 'https://code.s3.yandex.net/react/code/bun-02-large.png',
              __v: 0,
            },
          ],
        }),
        contentType: 'application/json',
      });
    });

    await page.goto('/');
    await page.waitForSelector('text=Соберите бургер');

    const ingredientButton = page.getByRole('button', {
      name: /Краторная булка N-200i/,
    });
    await ingredientButton.first().click();
    await expect(page.getByRole('dialog')).toBeVisible();

    // Close modal
    await page.getByRole('button', { name: 'Закрыть' }).click();
    await expect(page.getByRole('dialog')).not.toBeVisible();
  });

  test('should drag bun to constructor', async ({ page }) => {
    await page.route('**/api/ingredients', async (route) => {
      await route.fulfill({
        body: JSON.stringify({
          success: true,
          data: [
            {
              _id: '643d69a5c3f7b9001cfa093c',
              name: 'Краторная булка N-200i',
              type: 'bun',
              proteins: 80,
              fat: 24,
              carbohydrates: 53,
              calories: 420,
              price: 1255,
              image: 'https://code.s3.yandex.net/react/code/bun-02.png',
              image_mobile: 'https://code.s3.yandex.net/react/code/bun-02-mobile.png',
              image_large: 'https://code.s3.yandex.net/react/code/bun-02-large.png',
              __v: 0,
            },
          ],
        }),
        contentType: 'application/json',
      });
    });

    await page.goto('/');
    await page.waitForSelector('text=Соберите бургер');

    // Используем evaluate для drag-and-drop
    await page.evaluate(() => {
      const bunCard = document.querySelector('li[class*="ingredient_card"]');
      const bunSlot = document.querySelector('[data-testid="bun-slot-top"]');

      if (!bunCard || !bunSlot) return;

      const dataTransfer = new DataTransfer();

      const dragStart = new DragEvent('dragstart', {
        bubbles: true,
        cancelable: true,
        dataTransfer,
      });
      bunCard.dispatchEvent(dragStart);

      const dragOver = new DragEvent('dragover', {
        bubbles: true,
        cancelable: true,
        dataTransfer,
      });
      bunSlot.dispatchEvent(dragOver);

      const drop = new DragEvent('drop', {
        bubbles: true,
        cancelable: true,
        dataTransfer,
      });
      bunSlot.dispatchEvent(drop);
    });

    // Bun should be in constructor
    await expect(page.getByText(/Краторная булка N-200i.*верх/)).toBeVisible({ timeout: 5000 });
  });

  test('should drag filling to constructor', async ({ page }) => {
    await page.route('**/api/ingredients', async (route) => {
      await route.fulfill({
        body: JSON.stringify({
          success: true,
          data: [
            {
              _id: '643d69a5c3f7b9001cfa0941',
              name: 'Биокотлета из марсианской Магнолии',
              type: 'main',
              proteins: 420,
              fat: 142,
              carbohydrates: 242,
              calories: 4242,
              price: 424,
              image: 'https://code.s3.yandex.net/react/code/meat-01.png',
              image_mobile: 'https://code.s3.yandex.net/react/code/meat-01-mobile.png',
              image_large: 'https://code.s3.yandex.net/react/code/meat-01-large.png',
              __v: 0,
            },
          ],
        }),
        contentType: 'application/json',
      });
    });

    await page.goto('/');
    await page.waitForSelector('text=Соберите бургер');

    await page.evaluate(() => {
      const fillingCard = document.querySelector('li[class*="ingredient_card"]');
      const fillingTarget = document.querySelector('[data-testid="filling-target"]');

      if (!fillingCard || !fillingTarget) return;

      const dataTransfer = new DataTransfer();

      fillingCard.dispatchEvent(
        new DragEvent('dragstart', { bubbles: true, cancelable: true, dataTransfer })
      );
      fillingTarget.dispatchEvent(
        new DragEvent('dragover', { bubbles: true, cancelable: true, dataTransfer })
      );
      fillingTarget.dispatchEvent(
        new DragEvent('drop', { bubbles: true, cancelable: true, dataTransfer })
      );
    });

    await expect(page.locator('[data-testid^="constructor-filling-"]')).toBeVisible({
      timeout: 5000,
    });
  });

  test('should calculate total price correctly', async ({ page }) => {
    await page.route('**/api/ingredients', async (route) => {
      await route.fulfill({
        body: JSON.stringify({
          success: true,
          data: [
            {
              _id: '643d69a5c3f7b9001cfa093c',
              name: 'Краторная булка N-200i',
              type: 'bun',
              proteins: 80,
              fat: 24,
              carbohydrates: 53,
              calories: 420,
              price: 1255,
              image: 'https://code.s3.yandex.net/react/code/bun-02.png',
              image_mobile: 'https://code.s3.yandex.net/react/code/bun-02-mobile.png',
              image_large: 'https://code.s3.yandex.net/react/code/bun-02-large.png',
              __v: 0,
            },
            {
              _id: '643d69a5c3f7b9001cfa0941',
              name: 'Биокотлета из марсианской Магнолии',
              type: 'main',
              proteins: 420,
              fat: 142,
              carbohydrates: 242,
              calories: 4242,
              price: 424,
              image: 'https://code.s3.yandex.net/react/code/meat-01.png',
              image_mobile: 'https://code.s3.yandex.net/react/code/meat-01-mobile.png',
              image_large: 'https://code.s3.yandex.net/react/code/meat-01-large.png',
              __v: 0,
            },
          ],
        }),
        contentType: 'application/json',
      });
    });

    await page.goto('/');
    await page.waitForSelector('text=Соберите бургер');

    // Добавляем булку
    await page.evaluate(() => {
      const cards = document.querySelectorAll('li[class*="ingredient_card"]');
      const bunSlot = document.querySelector('[data-testid="bun-slot-top"]');
      if (!bunSlot) return;

      const dataTransfer = new DataTransfer();
      cards[0]?.dispatchEvent(
        new DragEvent('dragstart', { bubbles: true, dataTransfer })
      );
      bunSlot.dispatchEvent(new DragEvent('dragover', { bubbles: true, dataTransfer }));
      bunSlot.dispatchEvent(new DragEvent('drop', { bubbles: true, dataTransfer }));
    });

    // Добавляем начинку
    await page.evaluate(() => {
      const cards = document.querySelectorAll('li[class*="ingredient_card"]');
      const fillingTarget = document.querySelector('[data-testid="filling-target"]');
      if (!fillingTarget) return;

      const dataTransfer = new DataTransfer();
      cards[1]?.dispatchEvent(
        new DragEvent('dragstart', { bubbles: true, dataTransfer })
      );
      fillingTarget.dispatchEvent(
        new DragEvent('dragover', { bubbles: true, dataTransfer })
      );
      fillingTarget.dispatchEvent(new DragEvent('drop', { bubbles: true, dataTransfer }));
    });

    // Total should be 2934 (1255 * 2 + 424)
    await expect(page.getByText('2934')).toBeVisible({ timeout: 5000 });
  });

  test('should enable order button when bun and fillings are added', async ({ page }) => {
    await page.route('**/api/ingredients', async (route) => {
      await route.fulfill({
        body: JSON.stringify({
          success: true,
          data: [
            {
              _id: '643d69a5c3f7b9001cfa093c',
              name: 'Краторная булка N-200i',
              type: 'bun',
              proteins: 80,
              fat: 24,
              carbohydrates: 53,
              calories: 420,
              price: 1255,
              image: 'https://code.s3.yandex.net/react/code/bun-02.png',
              image_mobile: 'https://code.s3.yandex.net/react/code/bun-02-mobile.png',
              image_large: 'https://code.s3.yandex.net/react/code/bun-02-large.png',
              __v: 0,
            },
            {
              _id: '643d69a5c3f7b9001cfa0941',
              name: 'Биокотлета из марсианской Магнолии',
              type: 'main',
              proteins: 420,
              fat: 142,
              carbohydrates: 242,
              calories: 4242,
              price: 424,
              image: 'https://code.s3.yandex.net/react/code/meat-01.png',
              image_mobile: 'https://code.s3.yandex.net/react/code/meat-01-mobile.png',
              image_large: 'https://code.s3.yandex.net/react/code/meat-01-large.png',
              __v: 0,
            },
          ],
        }),
        contentType: 'application/json',
      });
    });

    await page.goto('/');
    await page.waitForSelector('text=Соберите бургер');

    const orderButton = page.getByRole('button', { name: 'Оформить заказ' });
    await expect(orderButton).toBeDisabled();

    // Добавляем булку и начинку
    await page.evaluate(() => {
      const cards = document.querySelectorAll('li[class*="ingredient_card"]');
      const bunSlot = document.querySelector('[data-testid="bun-slot-top"]');
      const fillingTarget = document.querySelector('[data-testid="filling-target"]');

      if (!bunSlot || !fillingTarget) return;

      // Добавляем булку
      let dataTransfer = new DataTransfer();
      cards[0]?.dispatchEvent(
        new DragEvent('dragstart', { bubbles: true, dataTransfer })
      );
      bunSlot.dispatchEvent(new DragEvent('dragover', { bubbles: true, dataTransfer }));
      bunSlot.dispatchEvent(new DragEvent('drop', { bubbles: true, dataTransfer }));

      // Добавляем начинку
      dataTransfer = new DataTransfer();
      cards[1]?.dispatchEvent(
        new DragEvent('dragstart', { bubbles: true, dataTransfer })
      );
      fillingTarget.dispatchEvent(
        new DragEvent('dragover', { bubbles: true, dataTransfer })
      );
      fillingTarget.dispatchEvent(new DragEvent('drop', { bubbles: true, dataTransfer }));
    });

    await expect(orderButton).toBeEnabled({ timeout: 5000 });
  });

  test('should open order modal when clicking order button with auth', async ({ page }) => {
    // Сначала мокаем все API
    await page.route('**/api/ingredients', async (route) => {
      await route.fulfill({
        body: JSON.stringify({
          success: true,
          data: [
            {
              _id: '643d69a5c3f7b9001cfa093c',
              name: 'Краторная булка N-200i',
              type: 'bun',
              proteins: 80,
              fat: 24,
              carbohydrates: 53,
              calories: 420,
              price: 1255,
              image: 'https://code.s3.yandex.net/react/code/bun-02.png',
              image_mobile: 'https://code.s3.yandex.net/react/code/bun-02-mobile.png',
              image_large: 'https://code.s3.yandex.net/react/code/bun-02-large.png',
              __v: 0,
            },
            {
              _id: '643d69a5c3f7b9001cfa0941',
              name: 'Биокотлета из марсианской Магнолии',
              type: 'main',
              proteins: 420,
              fat: 142,
              carbohydrates: 242,
              calories: 4242,
              price: 424,
              image: 'https://code.s3.yandex.net/react/code/meat-01.png',
              image_mobile: 'https://code.s3.yandex.net/react/code/meat-01-mobile.png',
              image_large: 'https://code.s3.yandex.net/react/code/meat-01-large.png',
              __v: 0,
            },
          ],
        }),
        contentType: 'application/json',
      });
    });

    await page.route('**/api/auth/user', async (route) => {
      await route.fulfill({
        body: JSON.stringify({
          success: true,
          user: {
            email: 'test@test.com',
            name: 'Test User',
          },
        }),
        contentType: 'application/json',
      });
    });

    await page.route('**/api/orders', async (route) => {
      await route.fulfill({
        body: JSON.stringify({
          success: true,
          name: 'Test Order',
          order: {
            number: 12345,
          },
        }),
        contentType: 'application/json',
      });
    });

    // Устанавливаем токены в localStorage до загрузки страницы
    await page.addInitScript(() => {
      localStorage.setItem('accessToken', 'Bearer test-token');
      localStorage.setItem('refreshToken', 'test-refresh-token');
    });

    await page.goto('/');
    await page.waitForSelector('text=Соберите бургер');

    // Добавляем булку и начинку
    await page.evaluate(() => {
      const cards = document.querySelectorAll('li[class*="ingredient_card"]');
      const bunSlot = document.querySelector('[data-testid="bun-slot-top"]');
      const fillingTarget = document.querySelector('[data-testid="filling-target"]');

      if (!bunSlot || !fillingTarget) return;

      let dataTransfer = new DataTransfer();
      cards[0]?.dispatchEvent(
        new DragEvent('dragstart', { bubbles: true, dataTransfer })
      );
      bunSlot.dispatchEvent(new DragEvent('dragover', { bubbles: true, dataTransfer }));
      bunSlot.dispatchEvent(new DragEvent('drop', { bubbles: true, dataTransfer }));

      dataTransfer = new DataTransfer();
      cards[1]?.dispatchEvent(
        new DragEvent('dragstart', { bubbles: true, dataTransfer })
      );
      fillingTarget.dispatchEvent(
        new DragEvent('dragover', { bubbles: true, dataTransfer })
      );
      fillingTarget.dispatchEvent(new DragEvent('drop', { bubbles: true, dataTransfer }));
    });

    // Ждём, пока кнопка станет активной
    const orderButton = page.getByRole('button', { name: 'Оформить заказ' });
    await expect(orderButton).toBeEnabled({ timeout: 5000 });

    await orderButton.click();

    // Order modal should appear
    await expect(page.getByRole('dialog')).toBeVisible({ timeout: 10000 });
    await expect(page.getByText('12345')).toBeVisible();
  });

  test('should close order modal on close button', async ({ page }) => {
    await page.route('**/api/ingredients', async (route) => {
      await route.fulfill({
        body: JSON.stringify({
          success: true,
          data: [
            {
              _id: '643d69a5c3f7b9001cfa093c',
              name: 'Краторная булка N-200i',
              type: 'bun',
              proteins: 80,
              fat: 24,
              carbohydrates: 53,
              calories: 420,
              price: 1255,
              image: 'https://code.s3.yandex.net/react/code/bun-02.png',
              image_mobile: 'https://code.s3.yandex.net/react/code/bun-02-mobile.png',
              image_large: 'https://code.s3.yandex.net/react/code/bun-02-large.png',
              __v: 0,
            },
            {
              _id: '643d69a5c3f7b9001cfa0941',
              name: 'Биокотлета из марсианской Магнолии',
              type: 'main',
              proteins: 420,
              fat: 142,
              carbohydrates: 242,
              calories: 4242,
              price: 424,
              image: 'https://code.s3.yandex.net/react/code/meat-01.png',
              image_mobile: 'https://code.s3.yandex.net/react/code/meat-01-mobile.png',
              image_large: 'https://code.s3.yandex.net/react/code/meat-01-large.png',
              __v: 0,
            },
          ],
        }),
        contentType: 'application/json',
      });
    });

    await page.route('**/api/auth/user', async (route) => {
      await route.fulfill({
        body: JSON.stringify({
          success: true,
          user: {
            email: 'test@test.com',
            name: 'Test User',
          },
        }),
        contentType: 'application/json',
      });
    });

    await page.route('**/api/orders', async (route) => {
      await route.fulfill({
        body: JSON.stringify({
          success: true,
          name: 'Test Order',
          order: {
            number: 12345,
          },
        }),
        contentType: 'application/json',
      });
    });

    // Устанавливаем токены в localStorage до загрузки страницы
    await page.addInitScript(() => {
      localStorage.setItem('accessToken', 'Bearer test-token');
      localStorage.setItem('refreshToken', 'test-refresh-token');
    });

    await page.goto('/');
    await page.waitForSelector('text=Соберите бургер');

    // Добавляем ингредиенты
    await page.evaluate(() => {
      const cards = document.querySelectorAll('li[class*="ingredient_card"]');
      const bunSlot = document.querySelector('[data-testid="bun-slot-top"]');
      const fillingTarget = document.querySelector('[data-testid="filling-target"]');

      if (!bunSlot || !fillingTarget) return;

      let dataTransfer = new DataTransfer();
      cards[0]?.dispatchEvent(
        new DragEvent('dragstart', { bubbles: true, dataTransfer })
      );
      bunSlot.dispatchEvent(new DragEvent('dragover', { bubbles: true, dataTransfer }));
      bunSlot.dispatchEvent(new DragEvent('drop', { bubbles: true, dataTransfer }));

      dataTransfer = new DataTransfer();
      cards[1]?.dispatchEvent(
        new DragEvent('dragstart', { bubbles: true, dataTransfer })
      );
      fillingTarget.dispatchEvent(
        new DragEvent('dragover', { bubbles: true, dataTransfer })
      );
      fillingTarget.dispatchEvent(new DragEvent('drop', { bubbles: true, dataTransfer }));
    });

    const orderButton = page.getByRole('button', { name: 'Оформить заказ' });
    await expect(orderButton).toBeEnabled({ timeout: 5000 });
    await orderButton.click();

    await expect(page.getByRole('dialog')).toBeVisible({ timeout: 10000 });

    // Close modal
    await page.getByRole('button', { name: 'Закрыть' }).click();
    await expect(page.getByRole('dialog')).not.toBeVisible();

    // Constructor should be cleared - check top bun slot
    await expect(page.getByTestId('bun-slot-top').getByText('Перетащите булку сюда')).toBeVisible();
  });

  test('should remove filling from constructor', async ({ page }) => {
    await page.route('**/api/ingredients', async (route) => {
      await route.fulfill({
        body: JSON.stringify({
          success: true,
          data: [
            {
              _id: '643d69a5c3f7b9001cfa0941',
              name: 'Биокотлета из марсианской Магнолии',
              type: 'main',
              proteins: 420,
              fat: 142,
              carbohydrates: 242,
              calories: 4242,
              price: 424,
              image: 'https://code.s3.yandex.net/react/code/meat-01.png',
              image_mobile: 'https://code.s3.yandex.net/react/code/meat-01-mobile.png',
              image_large: 'https://code.s3.yandex.net/react/code/meat-01-large.png',
              __v: 0,
            },
          ],
        }),
        contentType: 'application/json',
      });
    });

    await page.goto('/');
    await page.waitForSelector('text=Соберите бургер');

    // Добавляем начинку
    await page.evaluate(() => {
      const fillingCard = document.querySelector('li[class*="ingredient_card"]');
      const fillingTarget = document.querySelector('[data-testid="filling-target"]');

      if (!fillingCard || !fillingTarget) return;

      const dataTransfer = new DataTransfer();
      fillingCard.dispatchEvent(
        new DragEvent('dragstart', { bubbles: true, dataTransfer })
      );
      fillingTarget.dispatchEvent(
        new DragEvent('dragover', { bubbles: true, dataTransfer })
      );
      fillingTarget.dispatchEvent(new DragEvent('drop', { bubbles: true, dataTransfer }));
    });

    const fillingInConstructor = page.locator('[data-testid^="constructor-filling-"]');
    await expect(fillingInConstructor).toBeVisible({ timeout: 5000 });

    // ConstructorElement из библиотеки рендерит кнопку удаления
    // Нужно найти элемент с классом constructor-element__action
    const deleteButton = page.locator('.constructor-element__action');
    await expect(deleteButton).toBeVisible({ timeout: 2000 });
    await deleteButton.click();

    // Filling should be removed
    await expect(page.getByText('Перетащите начинку сюда')).toBeVisible({ timeout: 5000 });
  });
});

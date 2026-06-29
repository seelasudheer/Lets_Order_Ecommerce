import { expect, test } from '@playwright/test';
import { addProductToCart, completeCheckout, openPage } from './helpers.js';

test.describe('Order success page Playwright unit tests', () => {
  test('shows customer name, deterministic order id, and delivery estimate', async ({ page }) => {
    await addProductToCart(page, 'Fresh Basket');
    await completeCheckout(page, 'Sudheer QA');

    await expect(page.getByTestId('success-page')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Thank you, Sudheer QA!' })).toBeVisible();
    await expect(page.getByTestId('order-id')).toHaveText('LO-SUDH-1001');
    await expect(page.getByText('Estimated delivery: Today, 6 PM - 9 PM')).toBeVisible();
  });

  test('copies order id state and routes back to products', async ({ page }) => {
    await addProductToCart(page, 'Fresh Basket');
    await completeCheckout(page, 'Sudheer QA');

    await page.getByRole('button', { name: 'Copy order id' }).click();
    await expect(page.getByRole('button', { name: 'Copied' })).toBeVisible();

    await page.getByRole('button', { name: 'Order more' }).click();
    await expect(page.getByTestId('products-page')).toBeVisible();
  });

  test('uses shopper fallback when success page is opened directly', async ({ page }) => {
    await openPage(page, 'Success');

    await expect(page.getByRole('heading', { name: 'Thank you, Shopper!' })).toBeVisible();
    await expect(page.getByTestId('order-id')).toHaveText('LO-SHOP-1001');
    await expect(page.getByText('We received your $0 order and will send delivery updates soon.')).toBeVisible();
  });
});

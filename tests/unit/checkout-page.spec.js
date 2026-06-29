import { expect, test } from '@playwright/test';
import { addProductToCart, openPage } from './helpers.js';

test.describe('Checkout page Playwright unit tests', () => {
  test('guards checkout when the cart is empty', async ({ page }) => {
    await openPage(page, 'Checkout');

    await expect(page.getByText('Add at least one product before checkout.')).toBeVisible();
    await page.getByRole('button', { name: 'Browse products' }).click();
    await expect(page.getByTestId('products-page')).toBeVisible();
  });

  test('updates total for express delivery and payment method', async ({ page }) => {
    await addProductToCart(page, 'Coffee Kit');
    await page.getByTestId('cart-page').getByRole('button', { name: 'Checkout' }).click();

    await expect(page.getByTestId('checkout-total')).toHaveText('$24');
    await page.getByLabel('Express delivery - $6').check();
    await page.getByLabel('Payment method').selectOption('upi');

    await expect(page.getByTestId('checkout-total')).toHaveText('$30');
    await expect(page.getByText('Payment: UPI')).toBeVisible();
  });

  test('keeps Place order disabled until terms are accepted', async ({ page }) => {
    await addProductToCart(page, 'Coffee Kit');
    await page.getByTestId('cart-page').getByRole('button', { name: 'Checkout' }).click();

    await expect(page.getByRole('button', { name: 'Place order' })).toBeDisabled();
    await page.getByLabel('I agree to the order terms').check();
    await expect(page.getByRole('button', { name: 'Place order' })).toBeEnabled();
  });

  test('submits completed checkout and lands on success page', async ({ page }) => {
    await addProductToCart(page, 'Coffee Kit');
    await page.getByTestId('cart-page').getByRole('button', { name: 'Checkout' }).click();

    await page.getByLabel('Full name').fill('QA Shopper');
    await page.getByLabel('Email').fill('qa.shopper@example.com');
    await page.getByLabel('Delivery address').fill('12 Automation Road');
    await page.getByLabel('I agree to the order terms').check();
    await page.getByRole('button', { name: 'Place order' }).click();

    await expect(page.getByTestId('success-page')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Thank you, QA Shopper!' })).toBeVisible();
  });
});

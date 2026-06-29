import { expect, test } from '@playwright/test';
import { addProductToCart, openPage } from './helpers.js';

test.describe('Cart page Playwright unit tests', () => {
  test('shows empty cart state and continue shopping action', async ({ page }) => {
    await openPage(page, 'Cart');

    await expect(page.getByText('Your cart is empty.')).toBeVisible();
    await page.getByRole('button', { name: 'Continue shopping' }).click();
    await expect(page.getByTestId('products-page')).toBeVisible();
  });

  test('updates quantity, subtotal, and free-delivery threshold', async ({ page }) => {
    await addProductToCart(page, 'Fresh Basket');

    await expect(page.getByTestId('cart-total')).toHaveText('$32');
    await expect(page.getByTestId('delivery-threshold')).toHaveText('$18 away from free delivery');

    await page.getByRole('button', { name: 'Increase Fresh Basket quantity' }).click();

    await expect(page.getByRole('complementary').getByText('Subtotal: $64')).toBeVisible();
    await expect(page.getByTestId('cart-total')).toHaveText('$64');
    await expect(page.getByTestId('delivery-threshold')).toHaveText('Free delivery unlocked');
  });

  test('applies valid and invalid coupon states', async ({ page }) => {
    await addProductToCart(page, 'Fresh Basket');

    await page.getByLabel('Coupon code').fill('wrong');
    await page.getByRole('button', { name: 'Apply' }).click();
    await expect(page.getByTestId('coupon-message')).toHaveText('Coupon is not valid');

    await page.getByLabel('Coupon code').fill('LETSORDER10');
    await page.getByRole('button', { name: 'Apply' }).click();
    await expect(page.getByTestId('coupon-message')).toHaveText('Coupon applied: -$3');
    await expect(page.getByTestId('cart-total')).toHaveText('$29');
  });

  test('decreases quantity to remove the only cart item', async ({ page }) => {
    await addProductToCart(page, 'Coffee Kit');

    await page.getByRole('button', { name: 'Decrease Coffee Kit quantity' }).click();

    await expect(page.getByText('Your cart is empty.')).toBeVisible();
  });

  test('combines duplicate product additions into one cart row', async ({ page }) => {
    await addProductToCart(page, 'Fresh Basket');
    await page.getByRole('button', { name: 'Products' }).click();
    await page.getByRole('button', { name: 'Add Fresh Basket to cart' }).click();

    await expect(page.getByRole('heading', { name: 'Fresh Basket' })).toHaveCount(1);
    await expect(page.getByLabel('Fresh Basket quantity').locator('strong')).toHaveText('2');
    await expect(page.getByTestId('cart-total')).toHaveText('$64');
  });
});

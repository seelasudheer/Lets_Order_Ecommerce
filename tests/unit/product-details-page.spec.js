import { expect, test } from '@playwright/test';
import { openPage } from './helpers.js';

test.describe('Product details page Playwright unit tests', () => {
  test('shows product tags, highlights, and selected pack price', async ({ page }) => {
    await openPage(page, 'Products');
    await page.getByRole('button', { name: 'View Coffee Kit' }).click();

    await expect(page.getByTestId('details-page')).toBeVisible();
    await expect(page.getByLabel('Product tags')).toContainText('Arabica');
    await expect(page.getByText('Medium roast beans')).toBeVisible();
    await expect(page.getByTestId('details-price')).toHaveText('$24');

    await page.getByLabel('Family pack').check();
    await expect(page.getByTestId('details-price')).toHaveText('$32');
  });

  test('switches between highlights and delivery information', async ({ page }) => {
    await openPage(page, 'Products');
    await page.getByRole('button', { name: 'View Fresh Basket' }).click();

    await page.getByRole('tab', { name: 'Delivery' }).click();

    await expect(page.getByTestId('delivery-panel')).toHaveText('Ships today with insulated packing.');
    await expect(page.getByRole('tab', { name: 'Delivery' })).toHaveAttribute('aria-selected', 'true');
  });

  test('returns to product catalog from details page', async ({ page }) => {
    await openPage(page, 'Products');
    await page.getByRole('button', { name: 'View Fresh Basket' }).click();
    await page.getByRole('button', { name: 'Back to products' }).click();

    await expect(page.getByTestId('products-page')).toBeVisible();
  });

  test('adds the detailed product to the cart', async ({ page }) => {
    await openPage(page, 'Products');
    await page.getByRole('button', { name: 'View Coffee Kit' }).click();

    await page.getByRole('button', { name: 'Add to cart' }).click();

    await expect(page.getByTestId('cart-page')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Coffee Kit' })).toBeVisible();
    await expect(page.getByTestId('cart-total')).toHaveText('$24');
  });
});

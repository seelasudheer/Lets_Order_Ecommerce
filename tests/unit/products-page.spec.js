import { expect, test } from '@playwright/test';
import { openPage } from './helpers.js';

test.describe('Products page Playwright unit tests', () => {
  test('filters products by search text and category', async ({ page }) => {
    await openPage(page, 'Products');

    await page.getByPlaceholder('Search by name').fill('coffee');
    await expect(page.getByTestId('catalog-status')).toHaveText('Showing 1 of 3 products - 0 saved');
    await expect(page.getByTestId('product-card-coffee-kit')).toBeVisible();
    await expect(page.getByTestId('product-card-fresh-basket')).toBeHidden();

    await page.getByLabel('Category').selectOption('Groceries');
    await expect(page.getByText('No products match your filters.')).toBeVisible();
  });

  test('sorts by low price and hides sold out products', async ({ page }) => {
    await openPage(page, 'Products');

    await page.getByLabel('Sort by').selectOption('price-low');
    await expect(page.locator('.product-card h2').first()).toHaveText('Snack Box');

    await page.getByLabel('In-stock only').check();
    await expect(page.getByTestId('product-card-snack-box')).toBeHidden();
    await expect(page.getByTestId('catalog-status')).toHaveText('Showing 2 of 3 products - 0 saved');
  });

  test('updates wishlist count and disables sold-out add action', async ({ page }) => {
    await openPage(page, 'Products');

    await page.getByRole('button', { name: 'Save Coffee Kit' }).click();
    await expect(page.getByTestId('catalog-status')).toHaveText('Showing 3 of 3 products - 1 saved');
    await expect(page.getByRole('button', { name: 'Remove Coffee Kit' })).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByRole('button', { name: 'Add Snack Box to cart' })).toBeDisabled();
  });

  test('recovers product list when filters are reset manually', async ({ page }) => {
    await openPage(page, 'Products');

    await page.getByPlaceholder('Search by name').fill('coffee');
    await page.getByLabel('Category').selectOption('Groceries');
    await expect(page.getByText('No products match your filters.')).toBeVisible();

    await page.getByPlaceholder('Search by name').fill('');
    await page.getByLabel('Category').selectOption('All');

    await expect(page.getByTestId('catalog-status')).toHaveText('Showing 3 of 3 products - 0 saved');
    await expect(page.getByTestId('product-card-fresh-basket')).toBeVisible();
    await expect(page.getByTestId('product-card-coffee-kit')).toBeVisible();
  });
});

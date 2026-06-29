import { expect, test } from '@playwright/test';
import { openPage } from './helpers.js';

test.describe('Home page Playwright unit tests', () => {
  test('shows store metrics and featured product delivery labels', async ({ page }) => {
    await openPage(page, 'Home');

    await expect(page.getByTestId('home-page')).toBeVisible();
    await expect(page.getByLabel('Store highlights')).toContainText('Same-day delivery');
    await expect(page.getByLabel('Store highlights')).toContainText('2 products ready now');
    await expect(page.getByLabel('Featured products')).toContainText('$32 - Today');
  });

  test('validates delivery pincode input', async ({ page }) => {
    await openPage(page, 'Home');

    await page.getByRole('textbox', { name: 'Delivery pincode' }).fill('123');
    await page.getByTestId('home-page').getByRole('button', { name: 'Check', exact: true }).click();
    await expect(page.getByTestId('delivery-message')).toHaveText('Enter a valid 6 digit pincode');

    await page.getByRole('textbox', { name: 'Delivery pincode' }).fill('500001');
    await page.getByTestId('home-page').getByRole('button', { name: 'Check', exact: true }).click();
    await expect(page.getByTestId('delivery-message')).toHaveText('Delivery available for 500001');
  });

  test('routes to Products when Shop now is clicked', async ({ page }) => {
    await openPage(page, 'Home');

    await page.getByRole('button', { name: 'Shop now' }).click();

    await expect(page.getByTestId('products-page')).toBeVisible();
  });
});

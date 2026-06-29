import { expect } from '@playwright/test';

export async function openPage(page, pageName) {
  await page.goto('/');
  if (pageName !== 'Home') {
    await page.getByRole('button', { name: pageName }).click();
  }
}

export async function addProductToCart(page, productName) {
  await openPage(page, 'Products');
  await page.getByRole('button', { name: `Add ${productName} to cart` }).click();
  await expect(page.getByTestId('cart-page')).toBeVisible();
}

export async function completeCheckout(page, customerName = 'Sudheer QA') {
  await page.getByTestId('cart-page').getByRole('button', { name: 'Checkout' }).click();
  await page.getByLabel('Full name').fill(customerName);
  await page.getByLabel('Email').fill('qa@example.com');
  await page.getByLabel('Delivery address').fill('221 Testing Street, Hyderabad');
  await page.getByLabel('I agree to the order terms').check();
  await page.getByRole('button', { name: 'Place order' }).click();
}

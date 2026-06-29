import { Given, Then, When } from '@cucumber/cucumber';
import { expect } from '@playwright/test';

const pageTestIds = {
  Home: 'home-page',
  Products: 'products-page',
  Details: 'details-page',
  Cart: 'cart-page',
  Checkout: 'checkout-page',
  Success: 'success-page'
};

const productPrices = {
  'Fresh Basket': 32,
  'Coffee Kit': 24,
  'Snack Box': 18
};

async function goToAppPage(page, appPageName, baseUrl) {
  await page.goto(baseUrl);
  if (appPageName !== 'Home') {
    await page.getByRole('button', { name: appPageName }).click();
  }
}

async function addProductToCart(page, productName, baseUrl) {
  await goToAppPage(page, 'Products', baseUrl);
  await page.getByRole('button', { name: `Add ${productName} to cart` }).click();
}

Given('the shopper is on the {string} page', async function (appPageName) {
  await goToAppPage(this.page, appPageName, this.baseUrl);
});

Given('the shopper has added {string} to the cart', async function (productName) {
  await addProductToCart(this.page, productName, this.baseUrl);
});

When('the shopper clicks Shop now', async function () {
  await this.page.getByRole('button', { name: 'Shop now' }).click();
});

When('the shopper opens product {string}', async function (productName) {
  await goToAppPage(this.page, 'Products', this.baseUrl);
  await this.page.getByRole('button', { name: `View ${productName}` }).click();
});

When('the shopper adds {string} to the cart', async function (productName) {
  await addProductToCart(this.page, productName, this.baseUrl);
});

When('the shopper adds the detailed product to the cart', async function () {
  await this.page.getByRole('button', { name: 'Add to cart' }).click();
});

When('the shopper removes {string} from the cart', async function (productName) {
  await this.page.getByRole('button', { name: `Remove ${productName}` }).click();
});

When('the shopper continues to checkout', async function () {
  await this.page.getByTestId('cart-page').getByRole('button', { name: 'Checkout' }).click();
});

When('the shopper submits valid delivery details', async function () {
  await this.page.getByLabel('Full name').fill('Sudheer QA');
  await this.page.getByLabel('Email').fill('qa@example.com');
  await this.page.getByLabel('Delivery address').fill('221 Testing Street, Hyderabad');
  await this.page.getByLabel('I agree to the order terms').check();
  await this.page.getByRole('button', { name: 'Place order' }).click();
});

When('the shopper clicks Order more', async function () {
  await this.page.getByRole('button', { name: 'Order more' }).click();
});

Then('the {string} page should be visible', async function (appPageName) {
  await expect(this.page.getByTestId(pageTestIds[appPageName])).toBeVisible();
});

Then('the page heading should be {string}', async function (heading) {
  await expect(this.page.getByRole('heading', { name: heading, level: 1 })).toBeVisible();
});

Then('the product list should show {int} products', async function (expectedCount) {
  await expect(this.page.locator('[data-testid^="product-card-"]')).toHaveCount(expectedCount);
});

Then('the product detail page should show {string}', async function (productName) {
  await expect(this.page.getByTestId('details-page')).toBeVisible();
  await expect(this.page.getByRole('heading', { name: productName, level: 1 })).toBeVisible();
});

Then('the cart should show {string}', async function (productName) {
  await expect(this.page.getByTestId('cart-page')).toBeVisible();
  await expect(this.page.getByRole('heading', { name: productName })).toBeVisible();
});

Then('the cart total should be ${int}', async function (expectedTotal) {
  await expect(this.page.getByTestId('cart-total')).toHaveText(`$${expectedTotal}`);
});

Then('the cart should be empty', async function () {
  await expect(this.page.getByText('Your cart is empty.')).toBeVisible();
});

Then('the checkout summary should show the order total for {string}', async function (productName) {
  await expect(this.page.getByText(`$${productPrices[productName]}`)).toBeVisible();
});

Then('the success message should thank {string}', async function (customerName) {
  await expect(this.page.getByRole('heading', { name: `Thank you, ${customerName}!` })).toBeVisible();
});

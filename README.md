# Lets Order

Lets Order is a Vite + React e-commerce sample application with six pages, Playwright page-level unit tests, and Playwright + Cucumber BDD integration tests.

## Pages

1. `Home` - brand landing area, store metrics, featured products, and pincode delivery checker.
2. `Products` - searchable/filterable catalog with category filter, sorting, wishlist, stock status, and sold-out handling.
3. `Product Details` - product tags, pack-size selection, dynamic price, highlights tab, and delivery tab.
4. `Cart` - cart item review, quantity controls, coupon validation, item subtotals, total, and free-delivery threshold.
5. `Checkout` - customer details, delivery method, payment method, terms acceptance, and calculated total.
6. `Order Success` - final confirmation, deterministic order id, delivery estimate, copy state, and order-more action.

## First Root File for BDD Test Cases

For the Playwright + Cucumber setup, the first root test file to create is:

```text
cucumber.js
```

That file tells Cucumber where the feature files and step definition files are located. After that, create feature files under `tests/features`.

The usual BDD order is:

1. Create `cucumber.js`.
2. Create a `.feature` file in `tests/features`.
3. Create matching step definitions in `tests/steps`.
4. Run `npm run test:bdd`.

## Project Structure

```text
.
|-- cucumber.js
|-- index.html
|-- package.json
|-- playwright.unit.config.js
|-- scripts
|   `-- run-playwright-unit.mjs
|-- vite.config.js
|-- src
|   |-- components
|   |   `-- PageHeader.jsx
|   |-- data
|   |   `-- products.js
|   |-- pages
|   |   |-- HomePage.jsx
|   |   |-- ProductsPage.jsx
|   |   |-- ProductDetailsPage.jsx
|   |   |-- CartPage.jsx
|   |   |-- CheckoutPage.jsx
|   |   `-- OrderSuccessPage.jsx
|   |-- main.jsx
|   `-- styles.css
`-- tests
    |-- features
    |   |-- 01-home.feature
    |   |-- 02-products.feature
    |   |-- 03-product-details.feature
    |   |-- 04-cart.feature
    |   |-- 05-checkout.feature
    |   `-- 06-order-success.feature
    |-- steps
    |   |-- hooks.js
    |   |-- lets-order.steps.js
    |   `-- world.js
    `-- unit
        |-- helpers.js
        |-- home-page.spec.js
        |-- products-page.spec.js
        |-- product-details-page.spec.js
        |-- cart-page.spec.js
        |-- checkout-page.spec.js
        `-- order-success-page.spec.js
```

## Unit Test Cases

Unit tests live in `tests/unit` and use Playwright Test. These are browser-based page unit tests: each spec focuses on one page and verifies that page's own controls, states, and calculations.

Current unit scenarios:

- `home-page.spec.js` - verifies store metrics, featured product delivery labels, pincode validation, and Shop now routing.
- `products-page.spec.js` - verifies search, category filtering, sorting, in-stock filtering, wishlist count, and sold-out add button state.
- `product-details-page.spec.js` - verifies tags, highlights, pack-size price changes, delivery tab switching, and catalog return.
- `cart-page.spec.js` - verifies empty cart behavior, quantity updates, subtotals, free-delivery threshold, and coupon validation.
- `checkout-page.spec.js` - verifies empty checkout guard, express delivery total, payment method display, and terms-controlled submit button.
- `order-success-page.spec.js` - verifies customer confirmation, order id, delivery estimate, copy state, and routing back to Products.

The Playwright unit-test root config file is:

```text
playwright.unit.config.js
```

The unit-test runner is:

```text
scripts/run-playwright-unit.mjs
```

That runner starts Vite, waits for the app to respond, runs Playwright, stops the Vite process, and exits with the Playwright status. This avoids Windows npm wrapper shutdown issues.

## BDD and Integration Test Structure

BDD feature files live in `tests/features`. Each page has one feature file. Inside each feature file there are two scenario styles:

- `@unit` scenarios: browser-level page checks written in Gherkin.
- `@integration` scenarios: browser flows that move across pages, such as product to cart or checkout to success.

Feature files use Gherkin:

```gherkin
Given the shopper is on the "Products" page
When the shopper adds "Fresh Basket" to the cart
Then the cart should show "Fresh Basket"
```

Step definitions live in `tests/steps/lets-order.steps.js`. They translate plain English into Playwright actions and assertions.

`tests/steps/hooks.js` starts the Vite app, launches a browser, creates a fresh page for every scenario, and closes everything after the run.

`tests/steps/world.js` stores shared test context, such as the browser and base URL.

## Commands

Install dependencies:

```bash
npm install
```

Start the app:

```bash
npm run dev
```

Run component unit tests:

```bash
npm run test:unit
```

Run Playwright + Cucumber BDD tests:

```bash
npm run test:bdd
```

Run both unit and BDD tests:

```bash
npm test
```

Run BDD tests and create an HTML report:

```bash
npm run test:report
```

The HTML report is written to:

```text
reports/cucumber-report.html
```

## Notes for a QA Programmer

Start with `tests/unit` when you want page-level Playwright checks. Start with `tests/features/01-home.feature` when you want to understand the end-user BDD flow.

When adding a unit test, create or reuse a helper in `tests/unit/helpers.js`, navigate to the target page, perform one user action or state change, and assert the visible result with Playwright locators.

When adding a BDD test, write the business-readable scenario first in a `.feature` file. Then add or reuse steps in `tests/steps/lets-order.steps.js`.

Prefer stable selectors like accessible button names, headings, labels, and `data-testid` attributes. This project uses those patterns so tests remain readable and less brittle.

# Lets Order

Lets Order is a Vite + React e-commerce sample application with six pages, component unit tests, and Playwright + Cucumber BDD integration tests.

## Pages

1. `Home` - brand landing area and entry point into shopping.
2. `Products` - product catalog with view and add actions.
3. `Product Details` - single product review page.
4. `Cart` - cart item review, quantity controls, and removal.
5. `Checkout` - customer delivery details and order summary.
6. `Order Success` - final order confirmation.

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
        |-- setup.js
        |-- HomePage.test.jsx
        |-- ProductsPage.test.jsx
        |-- ProductDetailsPage.test.jsx
        |-- CartPage.test.jsx
        |-- CheckoutPage.test.jsx
        `-- OrderSuccessPage.test.jsx
```

## Unit Test Cases

Unit tests live in `tests/unit` and use Vitest with React Testing Library. These tests render one React page component at a time and verify one unique behavior for that page.

Current unit scenarios:

- `HomePage.test.jsx` - verifies that clicking `Shop now` calls the shop action.
- `ProductsPage.test.jsx` - verifies that clicking `View Coffee Kit` sends the `coffee-kit` product id.
- `ProductDetailsPage.test.jsx` - verifies that the displayed product is passed to the cart handler.
- `CartPage.test.jsx` - verifies that removing `Fresh Basket` calls the quantity handler with quantity `0`.
- `CheckoutPage.test.jsx` - verifies that a completed delivery form submits the order.
- `OrderSuccessPage.test.jsx` - verifies that clicking `Order more` routes back to products.

The unit-test root setup file is:

```text
tests/unit/setup.js
```

Vitest loads that file from `vite.config.js` so Jest DOM matchers like `toBeVisible` and `toBeInTheDocument` are available.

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

Start with `tests/unit` when you want fast checks for one page component. Start with `tests/features/01-home.feature` when you want to understand the end-user flow.

When adding a unit test, render the page component, pass mock functions with `vi.fn()`, perform one user action, and assert the expected result.

When adding a BDD test, write the business-readable scenario first in a `.feature` file. Then add or reuse steps in `tests/steps/lets-order.steps.js`.

Prefer stable selectors like accessible button names, headings, labels, and `data-testid` attributes. This project uses those patterns so tests remain readable and less brittle.

Feature: Products page
  The products page lets shoppers compare and add available items.

  # Unit-style scenario: checks that catalog cards render correctly.
  @unit @products
  Scenario: Product catalog displays available products
    Given the shopper is on the "Products" page
    Then the "Products" page should be visible
    And the product list should show 3 products

  # Integration scenario: verifies product-to-cart behavior.
  @integration @products
  Scenario: Shopper adds a product from the catalog
    Given the shopper is on the "Products" page
    When the shopper adds "Fresh Basket" to the cart
    Then the cart should show "Fresh Basket"
    And the cart total should be $32

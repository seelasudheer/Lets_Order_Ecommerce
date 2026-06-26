Feature: Product details page
  The product details page gives shoppers confidence before adding an item.

  # Unit-style scenario: checks details content for a selected product.
  @unit @details
  Scenario: Shopper views a product details page
    Given the shopper is on the "Products" page
    When the shopper opens product "Coffee Kit"
    Then the product detail page should show "Coffee Kit"

  # Integration scenario: verifies details-to-cart behavior.
  @integration @details
  Scenario: Shopper adds an item after reviewing details
    Given the shopper is on the "Products" page
    When the shopper opens product "Snack Box"
    And the shopper adds the detailed product to the cart
    Then the cart should show "Snack Box"
    And the cart total should be $18

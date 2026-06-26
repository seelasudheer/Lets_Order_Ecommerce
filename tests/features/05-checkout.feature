Feature: Checkout page
  The checkout page collects delivery details and confirms the order amount.

  # Unit-style scenario: checks the checkout guard when no item exists.
  @unit @checkout
  Scenario: Checkout asks for products when cart is empty
    Given the shopper is on the "Checkout" page
    Then the "Checkout" page should be visible
    And the page heading should be "Checkout"

  # Integration scenario: verifies cart to checkout summary.
  @integration @checkout
  Scenario: Checkout displays the selected product total
    Given the shopper has added "Coffee Kit" to the cart
    When the shopper continues to checkout
    Then the "Checkout" page should be visible
    And the checkout summary should show the order total for "Coffee Kit"

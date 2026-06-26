Feature: Cart page
  The cart page lets shoppers review, update, and remove selected products.

  # Unit-style scenario: checks the empty cart state by itself.
  @unit @cart
  Scenario: Empty cart message is shown
    Given the shopper is on the "Cart" page
    Then the "Cart" page should be visible
    And the cart should be empty

  # Integration scenario: verifies that removing an item changes the cart state.
  @integration @cart
  Scenario: Shopper removes a product from the cart
    Given the shopper has added "Fresh Basket" to the cart
    When the shopper removes "Fresh Basket" from the cart
    Then the cart should be empty

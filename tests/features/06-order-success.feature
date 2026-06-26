Feature: Order success page
  The success page confirms the customer order after checkout.

  # Unit-style scenario: checks that the success page can render.
  @unit @success
  Scenario: Success page shows confirmation copy
    Given the shopper is on the "Success" page
    Then the "Success" page should be visible
    And the page heading should be "Order Success"

  # Integration scenario: verifies the full purchase path.
  @integration @success
  Scenario: Shopper places a complete order
    Given the shopper has added "Fresh Basket" to the cart
    When the shopper continues to checkout
    And the shopper submits valid delivery details
    Then the "Success" page should be visible
    And the success message should thank "Sudheer QA"

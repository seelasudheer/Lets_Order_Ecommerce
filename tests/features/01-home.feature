Feature: Home page
  The home page introduces Lets Order and routes shoppers into the product catalog.

  # Unit-style scenario: checks the Home page in isolation.
  @unit @home
  Scenario: Home page loads with the brand heading
    Given the shopper is on the "Home" page
    Then the "Home" page should be visible
    And the page heading should be "Lets Order"

  # Integration scenario: verifies navigation from Home to Products.
  @integration @home
  Scenario: Shopper starts shopping from the home page
    Given the shopper is on the "Home" page
    When the shopper clicks Shop now
    Then the "Products" page should be visible
    And the page heading should be "Products"

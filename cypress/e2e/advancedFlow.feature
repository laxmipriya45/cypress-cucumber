Feature: Advanced Shopping Flow

Scenario: Add high price products and checkout


Given I open the SauceDemo website
When I login with valid credentials
And I sort products by high to low price
And I add top 3 expensive products to cart
And I remove one product from cart
Then I should see 2 items in the cart
And I proceed to checkout
Then I should complete the order successfully
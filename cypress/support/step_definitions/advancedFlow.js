import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

// GIVEN
Given("I open the SauceDemo website", () => {
  cy.visit("https://www.saucedemo.com/");
});

// WHEN
When("I login with valid credentials", () => {
  cy.get('#user-name').type("standard_user");
  cy.get('#password').type("secret_sauce");
  cy.get('#login-button').click();
});

When("I sort products by high to low price", () => {
  cy.get('.product_sort_container')
    .select('Price (high to low)');
});

When("I add top 3 expensive products to cart", () => {
  cy.get('.inventory_item').each(($el, index) => {
    if (index < 3) {
      cy.wrap($el).find('button').click();
    }
  });
});

When("I remove one product from cart", () => {
  cy.get('.shopping_cart_link').click();
  cy.contains('Remove').first().click();
});

// THEN
Then("I should see 2 items in the cart", () => {
  cy.get('.cart_item')
    .should('have.length', 2);
});

When("I proceed to checkout", () => {
  cy.get('#checkout').click();

  cy.get('#first-name').type("Priya");
  cy.get('#last-name').type("Chris");
  cy.get('#postal-code').type("500001");

  cy.get('#continue').click();
});

Then("I should complete the order successfully", () => {
  cy.get('#finish').click();

  cy.get('.complete-header')
    .should('have.text', 'Thank you for your order!');
});
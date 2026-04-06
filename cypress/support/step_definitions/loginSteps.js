import { Given, Then } from "@badeball/cypress-cucumber-preprocessor";

Given("user opens website", () => {
  cy.visit("https://example.cypress.io");
});

Then("page should load", () => {
  cy.contains("Kitchen Sink").should("be.visible");
});


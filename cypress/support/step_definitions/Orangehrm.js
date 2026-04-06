//https://opensource-demo.orangehrmlive.com/web/index.php/auth/login

// import { Given, Then } from "@badeball/cypress-cucumber-preprocessor";
// Given("Open login page",()=>{
//     cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
// })
// When("Enter login credentials",()=>{
//     cy.get('input[name="username"]').type("Admin");
//     cy.get('input[name="password"]').type("password");

// })
// Then("should login to the orangehrm",()=>{
//     cy.get('button[type="submit"]').click();
// });

// import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

// Given("Open login page", () => {
//     cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
// });

// When("Enter login credentials", () => {
//     cy.get('input[name="username"]').type("Admin");
//     cy.get('input[name="password"]').type("admin123");
// });

// Then("should login to the orangehrm", () => {
//     cy.get('button[type="submit"]').click();
// });


import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

Given("Open login page", () => {
    cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    // wait until page loads properly
    cy.get('input[placeholder="Username"]', { timeout: 10000 })
      .should('be.visible');
});

When("Enter login credentials", () => {
    cy.get('input[placeholder="Username"]').type("Admin");
    cy.get('input[placeholder="Password"]').type("admin123");
});

Then("should login to the orangehrm", () => {
    cy.get('button[type="submit"]').click();
});

    // validate successful login
//     cy.url({ timeout: 10000 }).should('include', '/dashboard');

//     // optional extra validation
//     cy.contains('Dashboard').should('be.visible');
// });
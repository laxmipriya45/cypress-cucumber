
// const cucumber = require('cypress-cucumber-preprocessor').default
// const { defineConfig } = require("cypress");

// module.exports = defineConfig({
//   allowCypressEnv: True,

//   e2e: {
//     setupNodeEvents(on, config) {
//       on('file:preprocessor', cucumber())

//       // implement node event listeners here
//     },
//     specPattern: "cypress/e2e/*.feature",

//   },
// });
// const { defineConfig } = require("cypress");
// const createBundler = require("@bahmutov/cypress-esbuild-preprocessor");
// const addCucumberPreprocessorPlugin =
//   require("@badeball/cypress-cucumber-preprocessor").addCucumberPreprocessorPlugin;

// module.exports = defineConfig({
//   e2e: {
//     specPattern: "cypress/e2e/**/*.feature",   // ✅ FIXED

//     async setupNodeEvents(on, config) {
//       await addCucumberPreprocessorPlugin(on, config);

//       on("file:preprocessor", createBundler());

//       return config;
//     },
//   },
// });


const { defineConfig } = require("cypress");
const createBundler = require("@bahmutov/cypress-esbuild-preprocessor");
const addCucumberPreprocessorPlugin =
  require("@badeball/cypress-cucumber-preprocessor").addCucumberPreprocessorPlugin;

module.exports = defineConfig({
  e2e: {
    specPattern: "cypress/e2e/**/*.feature",

    async setupNodeEvents(on, config) {
      await addCucumberPreprocessorPlugin(on, config);

      on(
        "file:preprocessor",
        createBundler({
          plugins: [
            require("@badeball/cypress-cucumber-preprocessor/esbuild").createEsbuildPlugin(config),
          ],
        })
      );

      return config;
    },
  },
});
const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    // URL base da API do JSONPlaceholder
    baseUrl: 'https://jsonplaceholder.typicode.com',

    // Timeout para requisições de API
    requestTimeout: 10000,
    responseTimeout: 10000,

    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});

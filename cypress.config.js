// cypress.config.js

const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
    // Buraya video ayarını ekliyoruz:
    video: true, // BU SATIR KESİNLİKLE OLMALI!
    baseUrl: 'http://localhost:5173', // Base URL'i de ekleyelim
  },
});
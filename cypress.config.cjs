const { defineConfig } = require("cypress")

module.exports = defineConfig({
  e2e: {
    baseUrl: "http://localhost:5173/fitness-Militza-Fernandez-PFY2202/",
    setupNodeEvents(on, config) {
      return config
    }
  }
})

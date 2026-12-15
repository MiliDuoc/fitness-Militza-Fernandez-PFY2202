module.exports = {
  testEnvironment: "jsdom",
  testEnvironmentOptions: {
    customExportConditions: ["msw"]
  },
  setupFilesAfterEnv: ["<rootDir>/src/test/setupTests.js"],
  transform: {
    "^.+\\.(js|jsx|mjs)$": "babel-jest"
  },
  transformIgnorePatterns: [
    "/node_modules/(?!(msw|@mswjs|@open-draft|rettime|headers-polyfill|outvariant|strict-event-emitter|until-async)/)"
  ],
  moduleNameMapper: {
    "\\.(css|less|scss|sass)$": "identity-obj-proxy"
  },
  collectCoverageFrom: [
    "src/**/*.{js,jsx}",
    "!src/main.jsx",
    "!src/mocks/browser.js",
    "!src/services/apolloClient.js",
    "!src/services/baseUrl.js",
    "!src/**/*.test.{js,jsx}"
  ],
  coverageThreshold: {
    global: {
      statements: 90,
      functions: 90,
      lines: 90
    }
  }
}

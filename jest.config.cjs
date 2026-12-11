module.exports = {
  testEnvironment: "jest-fixed-jsdom",
  testEnvironmentOptions: {
    url: "http://localhost:5173/",
  },
  setupFiles: ["<rootDir>/src/test/polyfills.cjs"],
  setupFilesAfterEnv: ["<rootDir>/src/test/setup.js"],
  moduleNameMapper: {
    "\\.(css|less|scss|sass)$": "identity-obj-proxy",
  },
  transform: {
    "^.+\\.(js|jsx|mjs)$": "babel-jest",
  },
  transformIgnorePatterns: [
    "node_modules[/\\\\](?!(.*\\.mjs$|msw|@mswjs|until-async|rettime|@open-draft|outvariant|strict-event-emitter|headers-polyfill|is-node-process|@bundled-es-modules|@apollo|react-router|@remix-run|cookie|set-cookie-parser|turbo-stream|devalue|rxjs|@wry|optimism|graphql|ts-invariant|rehackt))",
  ],
  collectCoverageFrom: [
    "src/**/*.{js,jsx}",
    "!src/main.jsx",
    "!src/mocks/**",
    "!src/test/**",
    "!src/**/*.test.{js,jsx}",
  ],
  coverageThreshold: {
    global: {
      statements: 90,
      functions: 90,
      lines: 90,
    },
  },
};

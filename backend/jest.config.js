module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  roots: ['<rootDir>/src'],
  testMatch: ['**/__tests__/**/*.test.ts'],
  testPathIgnorePatterns: ['/node_modules/', '/dist/'],
  moduleFileExtensions: ['ts', 'js', 'json'],
  collectCoverageFrom: [
    'src/**/*.ts',
    '!src/**/*.d.ts',
    '!src/server.ts',
    '!src/scripts/**',
  ],
  // Longer timeout for integration tests
  testTimeout: 30000,
  // Setup file for integration tests
  globalSetup: undefined,
  globalTeardown: undefined,
  // Transform ESM modules
  transformIgnorePatterns: [
    'node_modules/(?!(jwks-rsa|jose)/)',
  ],
};

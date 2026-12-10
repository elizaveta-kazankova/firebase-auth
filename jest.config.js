const nextJest = require('next/jest');

const createJestConfig = nextJest({
  dir: './',
});

/** @type {import('jest').Config} */
const config = {
  testEnvironment: 'jest-environment-jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  moduleNameMapper: {
    '^@app/account/features/login$': '<rootDir>/libs/account/features/login/src/index.ts',
    '^@app/data-access/auth$': '<rootDir>/libs/data-access/auth/src/index.ts',
    '^@app/data-access/cookies$': '<rootDir>/libs/data-access/cookies/src/index.ts',
    '^@app/data-access/store$': '<rootDir>/libs/data-access/store/src/index.ts',
    '^@app/ui/ui-kit$': '<rootDir>/libs/ui/ui-kit/src/index.ts',
    '^@app/utils/form$': '<rootDir>/libs/utils/form/src/index.ts',
    '^@app/utils/navigation$': '<rootDir>/libs/utils/navigation/src/index.ts',
  },
  testPathIgnorePatterns: ['/node_modules/', '/.next/'],
};

module.exports = createJestConfig(config);
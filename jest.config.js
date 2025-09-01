module.exports = {
  projects: [
    {
      displayName: "root-app",
      testMatch: [
        "<rootDir>/apps/root-app/**/__tests__/**/*.{js,jsx,ts,tsx}",
        "<rootDir>/apps/root-app/**/*.{test,spec}.{js,jsx,ts,tsx}",
      ],
      preset: "jest-expo",
      setupFilesAfterEnv: ["<rootDir>/jest.setup.js"],
      transformIgnorePatterns: [
        "node_modules/(?!((jest-)?react-native|@react-native(-community)?)|expo(nent)?|@expo(nent)?/.*|@expo-google-fonts/.*|react-navigation|@react-navigation/.*|@unimodules/.*|unimodules|sentry-expo|native-base|react-native-svg)",
      ],
      collectCoverageFrom: [
        "apps/root-app/**/*.{ts,tsx}",
        "!apps/root-app/**/*.d.ts",
        "!apps/root-app/node_modules/**",
        "!apps/root-app/ios/**",
        "!apps/root-app/android/**",
      ],
    },
    {
      displayName: "mf-person",
      testMatch: [
        "<rootDir>/apps/mf-person/**/__tests__/**/*.{js,jsx,ts,tsx}",
        "<rootDir>/apps/mf-person/**/*.{test,spec}.{js,jsx,ts,tsx}",
      ],
      preset: "jest-expo",
      setupFilesAfterEnv: ["<rootDir>/jest.setup.js"],
      transformIgnorePatterns: [
        "node_modules/(?!((jest-)?react-native|@react-native(-community)?)|expo(nent)?|@expo(nent)?/.*|@expo-google-fonts/.*|react-navigation|@react-navigation/.*|@unimodules/.*|unimodules|sentry-expo|native-base|react-native-svg)",
      ],
      collectCoverageFrom: [
        "apps/mf-person/**/*.{ts,tsx,js,jsx}",
        "!apps/mf-person/**/*.d.ts",
        "!apps/mf-person/node_modules/**",
      ],
    },
    {
      displayName: "shared",
      testMatch: [
        "<rootDir>/packages/shared/**/__tests__/**/*.{js,jsx,ts,tsx}",
        "<rootDir>/packages/shared/**/*.{test,spec}.{js,jsx,ts,tsx}",
      ],
      preset: "jest-expo",
      setupFilesAfterEnv: ["<rootDir>/jest.setup.js"],
      transformIgnorePatterns: [
        "node_modules/(?!((jest-)?react-native|@react-native(-community)?)|expo(nent)?|@expo(nent)?/.*|@expo-google-fonts/.*|react-navigation|@react-navigation/.*|@unimodules/.*|unimodules|sentry-expo|native-base|react-native-svg)",
      ],
      collectCoverageFrom: [
        "packages/shared/**/*.{ts,tsx,js,jsx}",
        "!packages/shared/**/*.d.ts",
        "!packages/shared/node_modules/**",
      ],
    },
  ],
  collectCoverage: true,
  coverageDirectory: "coverage",
  coverageReporters: ["text", "lcov", "html"],
  watchman: true,
  verbose: true,
};

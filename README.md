# Expo Microfrontends Monorepo

A React Native Expo application demonstrating microfrontend architecture using Yarn workspaces in a monorepo setup.

## 📁 Project Structure

```
app-expo-microfronts-monorepo/
├── apps/
│   ├── root-app/          # Main Expo application
│   └── mf-person/         # Person microfrontend
├── packages/
│   └── shared/            # Shared utilities and testing helpers
├── e2e/                   # End-to-end tests
├── jest.config.js         # Jest configuration for all workspaces
└── .detoxrc.js           # Detox E2E test configuration
```

## 🛠 Tech Stack

- **React Native**: 0.79.6
- **React**: 19.0.0
- **Expo**: ~53.0.22
- **TypeScript**: ^5.9.2
- **React Navigation**: v7
- **Yarn Workspaces**: For monorepo management
- **Metro**: Bundler with monorepo configuration
- **Jest**: Unit testing framework
- **React Native Testing Library**: Component testing
- **Detox**: End-to-end testing
- **ESLint**: Code linting

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js**: v18.20.7 or later (recommended: use nvm)
- **Yarn**: v1.22.22 or later
- **Expo CLI**: Latest version
- **iOS Simulator** (for iOS development and E2E testing)
- **Android Studio** (for Android development and E2E testing)
- **Xcode** (for iOS development on macOS)
- **Detox CLI**: `npm install -g detox-cli` (for E2E testing)

### Node.js Version Management

```bash
# Install and use the correct Node.js version
nvm install 18.20.7
nvm use 18.20.7

# Or use the latest stable version
nvm use stable
```

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone <repository-url>
cd app-expo-microfronts-monorepo
```

### 2. Clean Installation (Recommended)

If you're setting up for the first time or encountering dependency issues:

```bash
# Clean all node_modules and lock files
rm -rf node_modules yarn.lock package-lock.json
rm -rf apps/*/node_modules
rm -rf packages/*/node_modules

# Install dependencies
yarn install
```

### 3. Install Dependencies

```bash
# Install all workspace dependencies
yarn install
```

## 🏃‍♂️ Running the Application

### Development Server

```bash
# Start the Expo development server
yarn start

# Or run from root directory
yarn workspace root-app start
```

### Platform-Specific Commands

```bash
# iOS Simulator
yarn ios

# Android Emulator
yarn android

# Web Browser
yarn web
```

### Individual Workspace Commands

```bash
# Run commands in specific workspaces
yarn workspace root-app start
yarn workspace root-app ios
yarn workspace root-app android
```

## 📱 Development Workflow

### 1. Start Development Server

```bash
yarn start
```

This will:
- Start the Metro bundler
- Display a QR code for Expo Go
- Show platform-specific run options

### 2. Choose Your Platform

- **iOS**: Press `i` or run `yarn ios`
- **Android**: Press `a` or run `yarn android`
- **Web**: Press `w` or run `yarn web`
- **Expo Go**: Scan QR code with Expo Go app

### 3. Development Tools

- Press `r` to reload the app
- Press `m` to toggle the developer menu
- Press `j` to open the debugger
- Press `?` to show all commands

## 🏗 Architecture

### Microfrontend Setup

The project demonstrates microfrontend architecture:

- **root-app**: Main application with navigation
- **mf-person**: Person-related microfrontend
- **shared**: Shared utilities, types, and testing helpers

### Module Resolution

The monorepo uses custom Metro configuration for proper module resolution:

```javascript
// metro.config.js
config.resolver.alias = {
  "mf-person": path.resolve(monorepoRoot, "apps/mf-person"),
};
```

### TypeScript Configuration

TypeScript is configured with path mapping for cross-workspace imports:

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "mf-person/*": ["../mf-person/*"]
    }
  }
}
```

## 🧪 Testing

This project includes comprehensive testing setup with Jest, React Native Testing Library, and Detox.

### Unit Testing

```bash
# Run all unit tests
yarn test

# Run tests in watch mode
yarn test:watch

# Run tests with coverage
yarn test:coverage

# Run tests for CI (no watch, with coverage)
yarn test:ci

# Run tests in specific workspace
yarn workspace root-app test
yarn workspace mf-person test
```

### Test Structure

- **Unit Tests**: Located in `__tests__` folders or `.test.tsx` files
- **Shared Testing Utilities**: Available in `packages/shared/testing`
- **Test Configuration**: `jest.config.js` in the root with multi-project setup

### Writing Tests

The project provides shared testing utilities:

```typescript
import { render, fireEvent, waitFor, mockUser } from 'shared/testing';

describe('MyComponent', () => {
  it('renders correctly', () => {
    const { getByText } = render(<MyComponent />);
    expect(getByText('Hello World')).toBeTruthy();
  });
});
```

### End-to-End Testing

E2E tests use Detox to test the complete user flow:

```bash
# Build the app for E2E testing
yarn build:e2e:ios
yarn build:e2e:android

# Run E2E tests
yarn test:e2e:ios
yarn test:e2e:android
```

### E2E Test Setup

1. **iOS Setup**:
   ```bash
   # Install iOS dependencies
   cd apps/root-app/ios && pod install
   
   # Build for testing
   yarn build:e2e:ios
   ```

2. **Android Setup**:
   ```bash
   # Ensure Android emulator is running
   # Build for testing
   yarn build:e2e:android
   ```

### Code Quality

```bash
# Run ESLint
yarn lint

# Fix ESLint issues
yarn lint:fix

# Type checking
yarn type-check
```

## 🔧 Troubleshooting

### Common Issues

#### 1. Metro Bundler Errors

```bash
# Clear Metro cache
yarn start --clear

# Or manually clear cache
npx expo start --clear
```

#### 2. iOS Build Errors

```bash
# Clean iOS build
cd apps/root-app/ios
rm -rf build/
pod install
```

#### 3. Dependency Conflicts

```bash
# Clean installation
rm -rf node_modules yarn.lock
rm -rf apps/*/node_modules
yarn install
```

#### 4. React Version Conflicts

Ensure all workspaces use the same React version:

```json
// In each package.json
{
  "dependencies": {
    "react": "19.0.0",
    "react-native": "0.79.6"
  }
}
```

#### 5. Test Failures

```bash
# Clear Jest cache
yarn test --clearCache

# Update snapshots
yarn test --updateSnapshot

# Run tests in debug mode
yarn test --verbose
```

### Error Resolution Steps

1. **Check Node.js version**: Ensure you're using Node.js 18.20.7+
2. **Clear caches**: Run `yarn start --clear`
3. **Reinstall dependencies**: Delete node_modules and run `yarn install`
4. **Check Metro config**: Ensure proper alias configuration
5. **Verify TypeScript paths**: Check tsconfig.json path mapping
6. **Run tests**: Ensure all tests pass with `yarn test`

## 📦 Package Management

### Adding Dependencies

```bash
# Add to root workspace
yarn add -W <package-name>

# Add to specific workspace
yarn workspace root-app add <package-name>
yarn workspace mf-person add <package-name>

# Add dev dependencies
yarn workspace root-app add -D <package-name>
```

### Workspace Commands

```bash
# List all workspaces
yarn workspaces info

# Run command in all workspaces
yarn workspaces run <command>

# Run command in specific workspace
yarn workspace <workspace-name> <command>
```

## 🚢 Building for Production

### iOS

```bash
# Build for iOS
yarn workspace root-app ios --configuration Release
```

### Android

```bash
# Build for Android
yarn workspace root-app android --variant release
```

### Web

```bash
# Build for web
yarn workspace root-app web:build
```

## 📚 Additional Resources

- [Expo Documentation](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/)
- [Yarn Workspaces](https://classic.yarnpkg.com/en/docs/workspaces/)
- [Metro Configuration](https://metrobundler.dev/docs/configuration)
- [TypeScript with React Native](https://reactnative.dev/docs/typescript)
- [Jest Testing Framework](https://jestjs.io/)
- [React Native Testing Library](https://callstack.github.io/react-native-testing-library/)
- [Detox E2E Testing](https://wix.github.io/Detox/)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Make your changes
4. Run tests: `yarn test`
5. Run linting: `yarn lint:fix`
6. Commit changes: `git commit -am 'Add some feature'`
7. Push to branch: `git push origin feature/your-feature`
8. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.
module.exports = {
  testRunner: {
    args: {
      $0: "jest",
      config: "e2e/jest.config.js",
    },
    jest: {
      setupTimeout: 120000,
    },
  },
  apps: {
    "ios.debug": {
      type: "ios.app",
      binaryPath:
        "apps/root-app/ios/build/Build/Products/Debug-iphonesimulator/rootapp.app",
      build:
        "cd apps/root-app && xcodebuild -workspace ios/rootapp.xcworkspace -scheme rootapp -configuration Debug -sdk iphonesimulator -derivedDataPath ios/build",
    },
    "ios.release": {
      type: "ios.app",
      binaryPath:
        "apps/root-app/ios/build/Build/Products/Release-iphonesimulator/rootapp.app",
      build:
        "cd apps/root-app && xcodebuild -workspace ios/rootapp.xcworkspace -scheme rootapp -configuration Release -sdk iphonesimulator -derivedDataPath ios/build",
    },
    "ios.test": {
      type: "ios.app",
      binaryPath:
        "apps/root-app/ios/build/Build/Products/Release-iphonesimulator/rootapp.app",
      build:
        "cd apps/root-app && EXPO_NO_DEV_CLIENT=1 xcodebuild -workspace ios/rootapp.xcworkspace -scheme rootapp -configuration Release -sdk iphonesimulator -derivedDataPath ios/build",
    },
    "android.debug": {
      type: "android.apk",
      binaryPath:
        "apps/root-app/android/app/build/outputs/apk/debug/app-debug.apk",
      build: "cd apps/root-app && ./android/gradlew assembleDebug -p android",
    },
    "android.release": {
      type: "android.apk",
      binaryPath:
        "apps/root-app/android/app/build/outputs/apk/release/app-release.apk",
      build: "cd apps/root-app && ./android/gradlew assembleRelease -p android",
    },
    "android.test": {
      type: "android.apk",
      binaryPath:
        "apps/root-app/android/app/build/outputs/apk/release/app-release.apk",
      build:
        "cd apps/root-app && EXPO_NO_DEV_CLIENT=1 ./android/gradlew assembleRelease -p android",
    },
  },
  devices: {
    simulator: {
      type: "ios.simulator",
      device: {
        type: "iPhone 16 Pro",
      },
    },
    attached: {
      type: "android.attached",
      device: {
        adbName: ".*",
      },
    },
    emulator: {
      type: "android.emulator",
      device: {
        avdName: "Pixel_3a_API_34",
      },
    },
  },
  configurations: {
    "ios.sim.debug": {
      device: "simulator",
      app: "ios.debug",
    },
    "ios.sim.release": {
      device: "simulator",
      app: "ios.release",
    },
    // Add test configurations
    "ios.sim.test": {
      device: "simulator",
      app: "ios.test",
    },
    "android.att.debug": {
      device: "attached",
      app: "android.debug",
    },
    "android.att.release": {
      device: "attached",
      app: "android.release",
    },
    "android.emu.debug": {
      device: "emulator",
      app: "android.debug",
    },
    "android.emu.release": {
      device: "emulator",
      app: "android.release",
    },
    // Add test configurations
    "android.emu.test": {
      device: "emulator",
      app: "android.test",
    },
  },
};

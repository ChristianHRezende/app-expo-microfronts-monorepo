const { device, expect, element, by, waitFor } = require("detox");
// EXPO DEV CLIENT ONLY
// beforeAll(async () => {
//   await device.launchApp();
// });
// EXPO DEV CLIENT ONLY
// beforeEach(async () => {
//   await device.reloadReactNative();
// });

beforeEach(async () => {
  await device.launchApp({ newInstance: true });
});

// Global test helpers
global.sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

global.waitForElement = async (testID, timeout = 10000) => {
  await waitFor(element(by.id(testID)))
    .toBeVisible()
    .withTimeout(timeout);
};

global.tapElement = async (testID) => {
  await element(by.id(testID)).tap();
};

global.typeInElement = async (testID, text) => {
  await element(by.id(testID)).typeText(text);
};

global.scrollToElement = async (testID, direction = "down") => {
  await element(by.id(testID)).scroll(200, direction);
};

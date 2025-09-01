const { device, expect, element, by, waitFor } = require("detox");

describe("Root App E2E Tests", () => {
  beforeAll(async () => {
    // await device.launchApp({ newInstance: true });
  });

  beforeEach(async () => {
    await device.launchApp({ newInstance: true });
  });

  it("should show home screen on launch", async () => {
    await waitFor(element(by.text("Welcome to Home Screen")))
      .toBeVisible()
      .withTimeout(10000);

    await expect(
      element(by.text("This is your main navigation screen"))
    ).toBeVisible();
    await expect(element(by.text("Go to Details"))).toBeVisible();
    await expect(element(by.text("Fetch Random User"))).toBeVisible();
  });

  it("should navigate to details screen", async () => {
    await element(by.text("Go to Details")).tap();

    await waitFor(element(by.text("Details Screen")))
      .toBeVisible()
      .withTimeout(5000);

    await expect(element(by.text("Item ID: 42"))).toBeVisible();
    await expect(element(by.text("Go Back"))).toBeVisible();
    await expect(element(by.text("Go to Home"))).toBeVisible();
  });

  it("should navigate back from details screen", async () => {
    // Navigate to details
    await element(by.text("Go to Details")).tap();

    await waitFor(element(by.text("Details Screen")))
      .toBeVisible()
      .withTimeout(5000);

    // Navigate back
    await element(by.text("Go Back")).tap();

    await waitFor(element(by.text("Welcome to Home Screen")))
      .toBeVisible()
      .withTimeout(5000);
  });

  it("should fetch user data and show microfrontend button", async () => {
    // Tap fetch user button
    await element(by.text("Fetch Random User")).tap();

    // Wait for the API call to complete and button to appear
    await waitFor(element(by.text("Open Microfrontend")))
      .toBeVisible()
      .withTimeout(10000);
  });

  it("should navigate to microfrontend screen after fetching user", async () => {
    // Fetch user data first
    await element(by.text("Fetch Random User")).tap();

    // Wait for microfrontend button to appear
    await waitFor(element(by.text("Open Microfrontend")))
      .toBeVisible()
      .withTimeout(10000);

    // Tap microfrontend button
    await element(by.text("Open Microfrontend")).tap();

    // Verify microfrontend screen appears
    await waitFor(element(by.text("Microfrontend: User Details")))
      .toBeVisible()
      .withTimeout(5000);
  });

  it("should complete full user flow", async () => {
    // Start at home
    await expect(element(by.text("Welcome to Home Screen"))).toBeVisible();

    // Navigate to details
    await element(by.text("Go to Details")).tap();
    await waitFor(element(by.text("Details Screen")))
      .toBeVisible()
      .withTimeout(5000);

    // Go back to home
    await element(by.text("Go to Home")).tap();
    await waitFor(element(by.text("Welcome to Home Screen")))
      .toBeVisible()
      .withTimeout(5000);

    // Fetch user and navigate to microfrontend
    await element(by.text("Fetch Random User")).tap();
    await waitFor(element(by.text("Open Microfrontend")))
      .toBeVisible()
      .withTimeout(10000);

    await element(by.text("Open Microfrontend")).tap();
    await waitFor(element(by.text("Microfrontend: User Details")))
      .toBeVisible()
      .withTimeout(5000);
  });
});

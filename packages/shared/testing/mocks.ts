// Common mock data for testing
export const mockUser = {
  name: {
    first: "John",
    last: "Doe",
  },
  email: "john.doe@example.com",
  phone: "(555) 123-4567",
  picture: {
    large: "https://randomuser.me/api/portraits/men/1.jpg",
    medium: "https://randomuser.me/api/portraits/med/men/1.jpg",
    thumbnail: "https://randomuser.me/api/portraits/thumb/men/1.jpg",
  },
  location: {
    city: "New York",
    country: "USA",
  },
};

export const mockApiResponse = {
  results: [mockUser],
  info: {
    seed: "test",
    results: 1,
    page: 1,
    version: "1.4",
  },
};

// Navigation mocks
export const mockNavigationProp = {
  navigate: jest.fn(),
  goBack: jest.fn(),
  dispatch: jest.fn(),
  setOptions: jest.fn(),
  isFocused: jest.fn(() => true),
  addListener: jest.fn(),
  removeListener: jest.fn(),
  canGoBack: jest.fn(() => true),
  getId: jest.fn(() => "test-screen"),
  getParent: jest.fn(),
  getState: jest.fn(() => ({
    key: "test",
    index: 0,
    routeNames: ["Home"],
    routes: [{ key: "Home", name: "Home" }],
  })),
  reset: jest.fn(),
  setParams: jest.fn(),
};

export const mockRouteProp = {
  key: "test-route",
  name: "TestScreen" as const,
  params: {},
  path: undefined,
};

// Expo mocks
export const mockExpoConstants = {
  appOwnership: "expo",
  deviceName: "iPhone Simulator",
  deviceYearClass: 2021,
  isDevice: false,
  platform: {
    ios: {
      platform: "ios",
      model: "iPhone",
      systemVersion: "15.0",
    },
  },
};

// React Native mocks
export const mockDimensions = {
  window: {
    width: 390,
    height: 844,
    scale: 3,
    fontScale: 1,
  },
  screen: {
    width: 390,
    height: 844,
    scale: 3,
    fontScale: 1,
  },
};

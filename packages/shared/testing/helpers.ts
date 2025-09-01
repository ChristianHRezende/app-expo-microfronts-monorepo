import { act } from "@testing-library/react-native";

// Async testing helpers
export const flushPromises = () => new Promise(setImmediate);

export const actAsync = async (callback: () => Promise<void>) => {
  await act(async () => {
    await callback();
    await flushPromises();
  });
};

// Component testing helpers
export const getTestId = (component: string, variant?: string) => {
  return variant ? `${component}-${variant}` : component;
};

// Form testing helpers
export const fillInput = async (
  getByTestId: any,
  testId: string,
  value: string
) => {
  const input = getByTestId(testId);
  await act(async () => {
    input.props.onChangeText(value);
  });
};

export const pressButton = async (getByTestId: any, testId: string) => {
  const button = getByTestId(testId);
  await act(async () => {
    button.props.onPress();
  });
};

// Network testing helpers
export const mockNetworkError = () => {
  global.fetch = jest.fn(() =>
    Promise.reject(new Error("Network Error"))
  ) as jest.Mock;
};

export const mockNetworkDelay = (response: any, delay = 1000) => {
  global.fetch = jest.fn(
    () =>
      new Promise((resolve) =>
        setTimeout(
          () =>
            resolve({
              ok: true,
              status: 200,
              json: () => Promise.resolve(response),
            }),
          delay
        )
      )
  ) as jest.Mock;
};

// Animation testing helpers
export const mockAnimations = () => {
  jest.mock("react-native/Libraries/Animated/NativeAnimatedHelper");

  // Mock timing animations to complete immediately
  const mockTiming = (value: any, config: any) => ({
    start: (callback?: (result: { finished: boolean }) => void) => {
      value._value = config.toValue;
      callback?.({ finished: true });
    },
    stop: jest.fn(),
    reset: jest.fn(),
  });

  jest.doMock("react-native", () => ({
    ...jest.requireActual("react-native"),
    Animated: {
      ...jest.requireActual("react-native").Animated,
      timing: mockTiming,
      spring: mockTiming,
      decay: mockTiming,
    },
  }));
};

// Date testing helpers
export const mockDate = (date: string | Date) => {
  const mockedDate = new Date(date);
  jest.spyOn(global, "Date").mockImplementation(() => mockedDate as any);
  return mockedDate;
};

export const restoreDate = () => {
  (global.Date as any).mockRestore();
};

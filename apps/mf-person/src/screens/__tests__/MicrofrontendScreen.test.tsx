import React from "react";
import { render } from "shared/testing";
import MicrofrontendScreen from "../MicrofrontendScreen";
import { mockUser, mockNavigationProp, mockRouteProp } from "shared/testing";

describe("MicrofrontendScreen", () => {
  it("renders correctly with user data", () => {
    const mockRoute = {
      ...mockRouteProp,
      params: { user: mockUser },
    };

    const { getByText } = render(
      <MicrofrontendScreen navigation={mockNavigationProp} route={mockRoute} />
    );

    expect(getByText("Microfrontend: User Details")).toBeTruthy();
    expect(getByText("Name: John Doe")).toBeTruthy();
    expect(getByText("Email: john.doe@example.com")).toBeTruthy();
  });

  it("renders no data message when user is not provided", () => {
    const mockRoute = {
      ...mockRouteProp,
      params: {},
    };

    const { getByText } = render(
      <MicrofrontendScreen navigation={mockNavigationProp} route={mockRoute} />
    );

    expect(getByText("Microfrontend: User Details")).toBeTruthy();
    expect(getByText("No user data provided.")).toBeTruthy();
  });

  it("renders no data message when user is undefined", () => {
    const mockRoute = {
      ...mockRouteProp,
      params: { user: undefined },
    };

    const { getByText } = render(
      <MicrofrontendScreen navigation={mockNavigationProp} route={mockRoute} />
    );

    expect(getByText("No user data provided.")).toBeTruthy();
  });

  it("handles different user data correctly", () => {
    const differentUser = {
      name: {
        first: "Jane",
        last: "Smith",
      },
      email: "jane.smith@example.com",
    };

    const mockRoute = {
      ...mockRouteProp,
      params: { user: differentUser },
    };

    const { getByText } = render(
      <MicrofrontendScreen navigation={mockNavigationProp} route={mockRoute} />
    );

    expect(getByText("Name: Jane Smith")).toBeTruthy();
    expect(getByText("Email: jane.smith@example.com")).toBeTruthy();
  });
});

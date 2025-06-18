import { render, screen } from "@testing-library/react";
import App from "../App";

describe("App", () => {
  it("renders correctly", () => {
    render(<App />);
    const elements = screen.getAllByText(/vite/i);
    expect(elements.length).toBeGreaterThan(0);
  });
});

import { render, screen } from "@testing-library/react";
import App from "../App";

describe("App", () => {
  it("renders correctly", () => {
    render(<App />);
    expect(screen.getByText(/ultreia/i)).toBeInTheDocument();
    const images = screen.getAllByRole("img");
    expect(images.length).toBeGreaterThan(0);
  });
});

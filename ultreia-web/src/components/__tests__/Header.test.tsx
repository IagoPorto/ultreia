import { render, screen } from "@testing-library/react";
import Header from "../Header";
import { MemoryRouter } from "react-router-dom";
import { vi } from "vitest";

vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (k: string) => (k === "AboutUs" ? "About Us" : k),
    i18n: { language: "es", changeLanguage: vi.fn() },
  }),
}));

describe("Header Component", () => {
  const renderHeader = () =>
    render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>,
    );

  it("renders the header container", () => {
    renderHeader();
    expect(screen.getByRole("banner")).toBeInTheDocument();
  });

  it("renders the logo with correct src and alt", () => {
    renderHeader();
    const logo = screen.getByAltText("Ultreia Logo");
    expect(logo).toHaveAttribute("src", "/ultreia-logo.png");
  });

  it("renders the About Us link with correct translation & href", () => {
    renderHeader();
    const aboutLink = screen.getByRole("link", { name: "About Us" });
    expect(aboutLink).toHaveAttribute("href", "/about-us");
  });

  it("renders the language selector trigger", () => {
    renderHeader();
    expect(screen.getByText("ES↓")).toBeInTheDocument();
  });
});

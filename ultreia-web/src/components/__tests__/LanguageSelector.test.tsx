import { render, screen, fireEvent } from "@testing-library/react";
import { vi } from "vitest";
import LanguageSelector from "../LangugeSelector";

vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    i18n: {
      language: "es",
      changeLanguage: vi.fn(),
    },
  }),
}));

describe("LanguageSelector component", () => {
  it("shows current language and dropdown on hover", () => {
    render(<LanguageSelector />);

    expect(screen.getByText("ES↓")).toBeInTheDocument();

    fireEvent.mouseEnter(screen.getByText("ES↓"));

    expect(screen.getByText("Español")).toBeInTheDocument();
    expect(screen.getByText("Galego")).toBeInTheDocument();
    expect(screen.getByText("Français")).toBeInTheDocument();
    expect(screen.getByText("English")).toBeInTheDocument();

    fireEvent.click(screen.getByText("English"));
  });
});

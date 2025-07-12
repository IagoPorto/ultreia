import { render, screen } from "@testing-library/react";
import { vi } from "vitest";

vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string) =>
      ({
        AboutUs: "About Us",
        OurMissionTitle: "Our Mission",
        OurCraftTitle: "Our Craft",
        OurInspirationTitle: "Our Inspiration",
        JoinUsTitle: "Join Us",
        AboutUsText1: "Thank you for visiting Ultreia.",
        AboutUsText2:
          "Ultreia is a word that comes from Latin, used by pilgrims of the Camino de Santiago.",
        AboutUsText3:
          "In Ultreia we want to convey the essence of this spiritual and physical journey through our jewelry.",
        AboutUsText4: "Ultreia pilgrims!",
      })[key] || key,
  }),
}));

import AboutUs from "../AboutUs";

describe("AboutUs Component", () => {
  it("renders the about us section", () => {
    render(<AboutUs />);
    expect(screen.getByText("About Us")).toBeInTheDocument();
  });

  it("renders the mission section", () => {
    render(<AboutUs />);
    expect(screen.getByText("Our Mission")).toBeInTheDocument();
    expect(
      screen.getByText("Thank you for visiting Ultreia."),
    ).toBeInTheDocument();
  });

  it("renders the craft section", () => {
    render(<AboutUs />);
    expect(screen.getByText("Our Craft")).toBeInTheDocument();
    expect(
      screen.getByText(
        /Ultreia is a word that comes from Latin, used by pilgrims of the Camino de Santiago./,
      ),
    ).toBeInTheDocument();
  });

  it("renders the inspiration section", () => {
    render(<AboutUs />);
    expect(screen.getByText("Our Inspiration")).toBeInTheDocument();
    expect(
      screen.getByText(
        /In Ultreia we want to convey the essence of this spiritual and physical journey through our jewelry./,
      ),
    ).toBeInTheDocument();
  });

  it("renders the join us section", () => {
    render(<AboutUs />);
    expect(screen.getByText("Join Us")).toBeInTheDocument();
    expect(screen.getByText("Ultreia pilgrims!")).toBeInTheDocument();
  });

  it("renders the images", () => {
    render(<AboutUs />);
    const imgs = screen.getAllByRole("img");
    expect(imgs.length).toBeGreaterThanOrEqual(3);
    imgs.forEach((img) => {
      expect(img).toHaveClass("about-image-split");
    });
  });
});

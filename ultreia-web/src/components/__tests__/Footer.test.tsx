import Footer from "../Footer";
import { render, screen } from "@testing-library/react";

describe("Footer Component", () => {
  it("renders the footer with correct content", () => {
    render(<Footer />);

    expect(screen.getByText("ULTREIA ®")).toBeInTheDocument();

    expect(
      screen.getByText("Santiago de Compostela, Spain"),
    ).toBeInTheDocument();
    expect(screen.getByText("contacto@portoactual.es")).toBeInTheDocument();
    expect(screen.getByText("+34 981 56 39 59")).toBeInTheDocument();
    expect(screen.getByText("@ultreia.joyeria")).toBeInTheDocument();

    expect(screen.getByText("Iago Porto")).toBeInTheDocument();
    expect(screen.getByText("Laura Blanco")).toBeInTheDocument();
  });
});

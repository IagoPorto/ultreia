import { render, screen } from "@testing-library/react";
import Body from "../Body";

it("renders four photo cards", () => {
  render(<Body />);
  const photoCards = screen
    .getAllByRole("img")
    .map((img) => img.closest(".photo-card"));
  expect(photoCards.length).toBe(2);
});

it("renders name and price fields by className", () => {
  const { container } = render(<Body />);

  const nameElements = container.querySelectorAll(".product-name");
  const priceElements = container.querySelectorAll(".product-price");

  expect(nameElements.length).toBeGreaterThan(0);
  expect(priceElements.length).toBeGreaterThan(0);

  nameElements.forEach((el) => {
    expect(el).toBeInTheDocument();
    expect(el).not.toBeEmptyDOMElement();
  });

  priceElements.forEach((el) => {
    expect(el).toBeInTheDocument();
    expect(el).not.toBeEmptyDOMElement();
  });
});

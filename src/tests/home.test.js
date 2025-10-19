import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import HomePage from "../pages/index";

describe("Calculate the tax rate of the shopping cart with multiple items", () => {
  it("ensures cart is initially empty", async () => {
    render(<HomePage />);
    const openCheckoutButton = screen.getByTestId("open-checkout-button");

    fireEvent.click(openCheckoutButton);
    
    const emptyCartText = screen.getByTestId("empty-cart-text");
    console.log(emptyCartText)

    expect(emptyCartText).toHaveTextContent("Your cart is empty");
  });

  it("calculates total with tax correctly", async () => {
    render(<HomePage />);
    const buttons = screen.getAllByTestId("increment-button");
    const addToCartButtons = screen.getAllByTestId("add-to-cart-button");
    const openCheckoutButton = screen.getByTestId("open-checkout-button");

    buttons.forEach((button) => {
      fireEvent.click(button);
    });

    addToCartButtons.forEach((button) => {
      fireEvent.click(button);
    });

    fireEvent.click(openCheckoutButton);

    const totalValue = screen.getByTestId("total-value");

    await waitFor(
      () => {
        expect(totalValue).toHaveTextContent("314.96");
      },
      { timeout: 2000 }
    );
  });
});

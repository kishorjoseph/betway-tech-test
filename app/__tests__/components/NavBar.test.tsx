
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import NavBar from "../../components/NavBar";

describe("NavBar Component", () => {
  const mockOnChange = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("renders all nav items", () => {
    render(<NavBar active="sports" onChange={mockOnChange} />);

    const items = ["sports", "live & real", "casino", "esports", "vegas"];
    items.forEach((item) => {
      expect(screen.getByText(item)).toBeInTheDocument();
    });
  });

  test("applies active class and color class to the active item", () => {
    const { container } = render(<NavBar active="casino" onChange={mockOnChange} />);

    const activeItem = screen.getByText("casino");
    expect(activeItem).toHaveClass("active", "orange-underline");

    const activeElements = container.querySelectorAll(".active");
    expect(activeElements.length).toBe(1);
  });

  test("calls onChange with correct item when clicked", () => {
    render(<NavBar active="sports" onChange={mockOnChange} />);

    const esportsItem = screen.getByText("esports");
    fireEvent.click(esportsItem);

    expect(mockOnChange).toHaveBeenCalledTimes(1);
    expect(mockOnChange).toHaveBeenCalledWith("esports");
  });

  test("updates active class when different items are rendered active", () => {
    const { rerender } = render(<NavBar active="sports" onChange={mockOnChange} />);
    expect(screen.getByText("sports")).toHaveClass("active");

    rerender(<NavBar active="vegas" onChange={mockOnChange} />);
    expect(screen.getByText("vegas")).toHaveClass("active", "yellow-underline");
    expect(screen.getByText("sports")).not.toHaveClass("active");
  });
});

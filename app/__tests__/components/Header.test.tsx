
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import Header from "../../components/Header";


jest.mock("../../components/NavBar", () => ({ active, onChange }: any) => (
  <nav data-testid="navbar">NavBar active: {active}</nav>
));
jest.mock("../../components/LoginModal", () => ({ onClose, onUpdateResult }: any) => (
  <div data-testid="login-modal">
    LoginModal
    <button onClick={() => onUpdateResult({ name: "John Doe" })}>Simulate Login</button>
    <button onClick={onClose}>Close Login</button>
  </div>
));
jest.mock("../../components/SignUpModal", () => ({ onClose, onUpdateResult }: any) => (
  <div data-testid="signup-modal">
    SignUpModal
    <button onClick={() => onUpdateResult({ name: "Jane Doe" })}>Simulate SignUp</button>
    <button onClick={onClose}>Close SignUp</button>
  </div>
));
jest.mock("../../components/Visible", () => ({ when, children }: any) => (when ? children : null));

describe("Header Component", () => {
  const mockOnChange = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("renders logo, login, and sign up buttons", () => {
    render(<Header active="home" onChange={mockOnChange} />);
    expect(screen.getByAltText("Betway Logo")).toBeInTheDocument();
    expect(screen.getByText("Login")).toBeInTheDocument();
    expect(screen.getByText("Sign up")).toBeInTheDocument();
  });

  test("opens login modal when clicking Login", () => {
    render(<Header active="home" onChange={mockOnChange} />);
    fireEvent.click(screen.getByText("Login"));
    expect(screen.getByTestId("login-modal")).toBeInTheDocument();
  });

  test("opens sign-up modal when clicking Sign up", () => {
    render(<Header active="home" onChange={mockOnChange} />);
    fireEvent.click(screen.getByText("Sign up"));
    expect(screen.getByTestId("signup-modal")).toBeInTheDocument();
  });

  test("after login, button changes to Logout and disables Sign up", () => {
    render(<Header active="home" onChange={mockOnChange} />);
    fireEvent.click(screen.getByText("Login"));
    fireEvent.click(screen.getByText("Simulate Login")); 

    expect(screen.getByText("Logout")).toBeInTheDocument();
    expect(screen.getByText("Sign up")).toBeDisabled();
  });

  test("clicking Logout resets user and reverts buttons", () => {
    render(<Header active="home" onChange={mockOnChange} />);
    fireEvent.click(screen.getByText("Login"));
    fireEvent.click(screen.getByText("Simulate Login")); 

    fireEvent.click(screen.getByText("Logout")); 

    expect(screen.getByText("Login")).toBeInTheDocument();
    expect(screen.getByText("Sign up")).not.toBeDisabled();
  });
});

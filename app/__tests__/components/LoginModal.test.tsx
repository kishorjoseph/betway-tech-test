
import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import LoginModal from "../../components/LoginModal";
import { loginUser } from "../../lib/services/authService";
import { fetchLoginUIText } from "../../lib/services/getLoginModalTextService";
import { validateLogin, hasLoginErrors } from "../../lib/utils/validateLogin";


jest.mock("next/link", () => ({ children }: any) => <a>{children}</a>);
jest.mock("../../lib/services/authService");
jest.mock("../../lib/services/getLoginModalTextService");
jest.mock("../../lib/utils/validateLogin");

describe("LoginModal Component", () => {
  const mockOnClose = jest.fn();
  const mockOnUpdateResult = jest.fn();

  const mockUIText = {
    title: "Login to Betway",
    subtitle: "Don't have an account?",
    registerLinkText: "Register",
    usernamePlaceholder: "Email",
    passwordPlaceholder: "Password",
    loginButtonText: "Login",
    forgotLinkText: "Forgot Password?",
  };

  beforeEach(() => {
    jest.clearAllMocks();
    (fetchLoginUIText as jest.Mock).mockResolvedValue(mockUIText);
    (validateLogin as jest.Mock).mockReturnValue({});
    (hasLoginErrors as jest.Mock).mockReturnValue(false);
  });

  test("renders null before uiText is loaded", async () => {
    let resolveFetch: any;
    (fetchLoginUIText as jest.Mock).mockImplementation(
      () => new Promise((res) => (resolveFetch = res))
    );

    const { container } = render(
      <LoginModal onClose={mockOnClose} onUpdateResult={mockOnUpdateResult} />
    );
    expect(container.firstChild).toBeNull();


    resolveFetch(mockUIText);
    await screen.findByText("Login to Betway");
  });

  test("renders UI text after fetch", async () => {
    render(<LoginModal onClose={mockOnClose} onUpdateResult={mockOnUpdateResult} />);

    expect(await screen.findByText("Login to Betway")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Email")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Password")).toBeInTheDocument();
    expect(screen.getByText("Login")).toBeInTheDocument();
  });

  test("shows validation errors when validation fails", async () => {
    (validateLogin as jest.Mock).mockReturnValue({ email: "Required" });
    (hasLoginErrors as jest.Mock).mockReturnValue(true);

    render(<LoginModal onClose={mockOnClose} onUpdateResult={mockOnUpdateResult} />);
    await screen.findByText("Login to Betway");

    fireEvent.click(screen.getByText("Login"));
    expect(validateLogin).toHaveBeenCalled();
    await waitFor(() => {
      expect(screen.getByText("Required")).toBeInTheDocument();
    });
  });

  test("handles successful login flow", async () => {
    (loginUser as jest.Mock).mockResolvedValue({ name: "John Doe" });

    render(<LoginModal onClose={mockOnClose} onUpdateResult={mockOnUpdateResult} />);
    await screen.findByText("Login to Betway");

    fireEvent.change(screen.getByPlaceholderText("Email"), { target: { value: "john@example.com" } });
    fireEvent.change(screen.getByPlaceholderText("Password"), { target: { value: "123456" } });
    fireEvent.click(screen.getByText("Login"));

    await waitFor(() => {
      expect(loginUser).toHaveBeenCalledWith("john@example.com", "123456");
      expect(mockOnUpdateResult).toHaveBeenCalledWith({ name: "John Doe" });
      expect(mockOnClose).toHaveBeenCalled();
    });
  });

  test("handles failed login flow", async () => {
    (loginUser as jest.Mock).mockRejectedValue(new Error("Invalid credentials"));

    render(<LoginModal onClose={mockOnClose} onUpdateResult={mockOnUpdateResult} />);
    await screen.findByText("Login to Betway");

    fireEvent.change(screen.getByPlaceholderText("Email"), { target: { value: "wrong@example.com" } });
    fireEvent.change(screen.getByPlaceholderText("Password"), { target: { value: "wrongpass" } });
    fireEvent.click(screen.getByText("Login"));

    await waitFor(() => {
      expect(screen.getByText("Invalid email/password")).toBeInTheDocument();
      expect(mockOnUpdateResult).not.toHaveBeenCalled();
      expect(mockOnClose).not.toHaveBeenCalled();
    });
  });
});

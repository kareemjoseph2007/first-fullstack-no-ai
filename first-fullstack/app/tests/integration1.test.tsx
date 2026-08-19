import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import LoginPage from "../login/page";
import { handlelogin } from "../utils/handlelogin";

vi.mock("../utils/handlelogin", () => ({
  handlelogin: vi.fn(),
}));

describe("Login page integration", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    cleanup();
  });

  it("submits the entered email and password to the login action", async () => {
    render(<LoginPage />);

    fireEvent.change(screen.getByPlaceholderText("Email"), {
      target: { value: "user@example.com" },
    });
    fireEvent.change(screen.getByPlaceholderText("Password"), {
      target: { value: "correct-password" },
    });

    fireEvent.click(screen.getByRole("button", { name: /login/i }));

    expect(handlelogin).toHaveBeenCalledTimes(1);

    const submittedFormData = vi.mocked(handlelogin).mock.calls[0][1] as FormData;
    expect(submittedFormData.get("Email")).toBe("user@example.com");
    expect(submittedFormData.get("password")).toBe("correct-password");
  });

  it("submits the rejected credentials through the same form flow", async () => {
    render(<LoginPage />);

    fireEvent.change(screen.getByPlaceholderText("Email"), {
      target: { value: "wrong@example.com" },
    });
    fireEvent.change(screen.getByPlaceholderText("Password"), {
      target: { value: "wrong-password" },
    });

    fireEvent.click(screen.getByRole("button", { name: /login/i }));

    expect(handlelogin).toHaveBeenCalledTimes(1);

    const submittedFormData = vi.mocked(handlelogin).mock.calls[0][1] as FormData;
    expect(submittedFormData.get("Email")).toBe("wrong@example.com");
    expect(submittedFormData.get("password")).toBe("wrong-password");
  });
});

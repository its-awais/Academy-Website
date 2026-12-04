import { afterEach, describe, expect, it, vi } from "vitest";
import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { adminMe, json, mockApi, renderAt } from "@/test/helpers";

afterEach(() => vi.unstubAllGlobals());

describe("Login page", () => {
  it("validates the form and does not call the API when it is invalid", async () => {
    const fetchMock = mockApi(null);
    renderAt("/login");
    await screen.findByRole("heading", { name: "Staff login" });
    await userEvent.type(screen.getByLabelText("Email"), "not-an-email");
    await userEvent.click(screen.getByRole("button", { name: "Log in" }));
    expect(await screen.findByText("Enter a valid email address")).toBeInTheDocument();
    expect(screen.getByText("Enter your password")).toBeInTheDocument();
    expect(fetchMock.mock.calls.some(([u]) => String(u).endsWith("/auth/login"))).toBe(false);
  });

  it("shows the server's error message when credentials are wrong", async () => {
    mockApi(null, (url) => url.endsWith("/auth/login")
      ? json(401, { error: { code: "invalid_credentials", message: "Incorrect email or password" } }) : undefined);
    renderAt("/login");
    await userEvent.type(await screen.findByLabelText("Email"), "a@b.co");
    await userEvent.type(screen.getByLabelText("Password"), "wrong");
    await userEvent.click(screen.getByRole("button", { name: "Log in" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Incorrect email or password");
  });

  it("goes to the dashboard after a successful login", async () => {
    mockApi(null, (url) => url.endsWith("/auth/login") ? json(200, adminMe) : undefined);
    const router = renderAt("/login");
    await userEvent.type(await screen.findByLabelText("Email"), "admin@example.com");
    await userEvent.type(screen.getByLabelText("Password"), "AdminPass12345");
    await userEvent.click(screen.getByRole("button", { name: "Log in" }));
    await waitFor(() => expect(router.state.location.pathname).toBe("/app"));
    expect(await screen.findByText("Welcome, Main Admin")).toBeInTheDocument();
  });
});

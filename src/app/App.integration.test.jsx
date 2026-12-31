import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { SERVICES, STORAGE_KEYS } from "../data/studioData.js";
import App from "./App.jsx";

function renderApp(initialPath = "/") {
  return render(
    <MemoryRouter initialEntries={[initialPath]}>
      <App />
    </MemoryRouter>,
  );
}

describe("Northline Studio SPA user journeys", () => {
  it("syncs a selected practice from Home across Navbar, About, and Contact and moves focus on route change", async () => {
    const user = userEvent.setup();
    const service = SERVICES[0];

    renderApp("/");

    const selectButton = await screen.findByRole("button", {
      name: `Select focus: ${service.title}`,
    });
    await user.click(selectButton);

    expect(selectButton).toHaveAttribute("aria-pressed", "true");
    expect(
      screen.getByRole("link", {
        name: `Selected service: ${service.shortLabel}. Go to contact form.`,
      }),
    ).toBeInTheDocument();

    const primaryNav = screen.getByRole("navigation", {
      name: /primary navigation/i,
    });
    await user.click(within(primaryNav).getByRole("link", { name: "About" }));

    expect(
      await screen.findByRole("heading", {
        name: `Active brief focus: ${service.title}`,
      }),
    ).toBeInTheDocument();
    expect(screen.getByRole("main")).toHaveFocus();

    await user.click(within(primaryNav).getByRole("link", { name: "Contact" }));

    const serviceSelect = await screen.findByLabelText(/practice focus/i);
    expect(serviceSelect).toHaveValue(service.id);
  });

  it("preserves unsubmitted draft text in memory across routes without writing PII to localStorage", async () => {
    const user = userEvent.setup();

    renderApp("/contact");

    const nameInput = await screen.findByLabelText(/your name/i);
    const emailInput = screen.getByLabelText(/email address/i);
    const overviewInput = screen.getByLabelText(/project overview/i);

    await user.type(nameInput, "Jordan Lee");
    await user.type(emailInput, "jordan@example.com");
    await user.type(
      overviewInput,
      "Migrating a legacy React frontend to modular architecture.",
    );

    const primaryNav = screen.getByRole("navigation", {
      name: /primary navigation/i,
    });
    await user.click(within(primaryNav).getByRole("link", { name: "About" }));
    await screen.findByRole("heading", { name: /small-surface engineering/i });

    await user.click(within(primaryNav).getByRole("link", { name: "Contact" }));

    expect(await screen.findByLabelText(/your name/i)).toHaveValue(
      "Jordan Lee",
    );
    expect(screen.getByLabelText(/email address/i)).toHaveValue(
      "jordan@example.com",
    );
    expect(screen.getByLabelText(/project overview/i)).toHaveValue(
      "Migrating a legacy React frontend to modular architecture.",
    );

    // Privacy invariant: personal fields must never appear in localStorage.
    const serializedStorage = Object.keys(window.localStorage)
      .map((key) => `${key}:${window.localStorage.getItem(key)}`)
      .join(" ");

    expect(serializedStorage).not.toContain("Jordan Lee");
    expect(serializedStorage).not.toContain("jordan@example.com");
    expect(serializedStorage).not.toContain("Migrating a legacy");
    expect(
      Object.keys(window.localStorage).every((key) =>
        Object.values(STORAGE_KEYS).includes(key),
      ),
    ).toBe(true);
  });

  it("focuses the first invalid field on empty submit, then generates a focus-managed receipt on valid submit", async () => {
    const user = userEvent.setup();

    renderApp("/contact");

    const nameInput = await screen.findByLabelText(/your name/i);
    await user.click(
      screen.getByRole("button", { name: /submit project brief/i }),
    );

    expect(screen.getByRole("alert")).toHaveTextContent(/please review/i);
    expect(nameInput).toHaveFocus();
    expect(nameInput).toHaveAttribute("aria-invalid", "true");

    await user.type(nameInput, "Samira Haddad");
    await user.type(
      screen.getByLabelText(/email address/i),
      "samira@northline.dev",
    );
    await user.type(
      screen.getByLabelText(/project overview/i),
      "Need an accessibility and routing audit for a multi-view React SPA.",
    );
    await user.click(
      screen.getByRole("button", { name: /submit project brief/i }),
    );

    const receiptHeading = await screen.findByRole("heading", {
      name: /inquiry captured in session memory/i,
    });
    expect(receiptHeading).toHaveFocus();
    expect(screen.getByText(/^NL-/)).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: /start another inquiry/i }),
    );
    expect(screen.getByLabelText(/your name/i)).toHaveValue("");
  });

  it("renders the 404 fallback for unknown routes and allows returning Home", async () => {
    const user = userEvent.setup();

    renderApp("/does-not-exist");

    expect(
      await screen.findByRole("heading", { name: /page not found/i }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("link", { name: /back to home/i }));
    expect(
      await screen.findByRole("heading", {
        name: /interfaces engineered for clarity/i,
      }),
    ).toBeInTheDocument();
  });
});

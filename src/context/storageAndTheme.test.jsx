import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import AppProvider from "../app/AppProvider.jsx";
import { SERVICES, STORAGE_KEYS } from "../data/studioData.js";
import { useInquiry } from "../hooks/useInquiry.js";
import { useTheme } from "../hooks/useTheme.js";

function ContextProbe() {
  const { theme, toggleTheme } = useTheme();
  const { selectedServiceId, selectService } = useInquiry();

  return (
    <div>
      <p data-testid="theme">{theme}</p>
      <p data-testid="service">{selectedServiceId ?? "none"}</p>
      <button type="button" onClick={toggleTheme}>
        Toggle theme
      </button>
      <button type="button" onClick={() => selectService("tampered-id")}>
        Select tampered
      </button>
      <button type="button" onClick={() => selectService(SERVICES[0].id)}>
        Select valid
      </button>
    </div>
  );
}

describe("ThemeContext and InquiryContext storage resilience", () => {
  it("recovers safely when localStorage contains malformed JSON", () => {
    window.localStorage.setItem(STORAGE_KEYS.THEME, "{broken-json");
    window.localStorage.setItem(STORAGE_KEYS.SELECTED_SERVICE, "{broken-json");

    render(
      <AppProvider>
        <ContextProbe />
      </AppProvider>,
    );

    expect(screen.getByTestId("theme")).toHaveTextContent("light");
    expect(screen.getByTestId("service")).toHaveTextContent("none");
    expect(document.documentElement.dataset.theme).toBe("light");
  });

  it("rejects non-allowlisted values stored in localStorage", () => {
    window.localStorage.setItem(STORAGE_KEYS.THEME, JSON.stringify("neon"));
    window.localStorage.setItem(
      STORAGE_KEYS.SELECTED_SERVICE,
      JSON.stringify("unknown-practice"),
    );

    render(
      <AppProvider>
        <ContextProbe />
      </AppProvider>,
    );

    expect(screen.getByTestId("theme")).toHaveTextContent("light");
    expect(screen.getByTestId("service")).toHaveTextContent("none");
  });

  it("toggles theme on documentElement, persists it, and ignores invalid service updates", async () => {
    const user = userEvent.setup();

    render(
      <AppProvider>
        <ContextProbe />
      </AppProvider>,
    );

    await user.click(screen.getByRole("button", { name: "Toggle theme" }));
    expect(screen.getByTestId("theme")).toHaveTextContent("dark");
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(JSON.parse(window.localStorage.getItem(STORAGE_KEYS.THEME))).toBe(
      "dark",
    );

    await user.click(screen.getByRole("button", { name: "Select tampered" }));
    expect(screen.getByTestId("service")).toHaveTextContent("none");

    await user.click(screen.getByRole("button", { name: "Select valid" }));
    expect(screen.getByTestId("service")).toHaveTextContent(SERVICES[0].id);
    expect(
      JSON.parse(window.localStorage.getItem(STORAGE_KEYS.SELECTED_SERVICE)),
    ).toBe(SERVICES[0].id);
  });
});

import { act, cleanup, render, screen, waitFor } from "@testing-library/react";
import { useState } from "react";
import { afterEach, describe, expect, it } from "vitest";

import useOAuth from "@/features/auth/utils/useOAuth";

function Harness() {
  const [error, setError] = useState<string | undefined>();
  useOAuth(setError);

  return <p data-testid="error">{error ?? ""}</p>;
}

const setUrl = (url: string) =>
  act(() => window.history.replaceState({}, "", url));

afterEach(() => {
  cleanup();
  window.history.replaceState({}, "", "/");
});

describe("useOAuth", () => {
  it("shows the error the callback sent back and clears the query", async () => {
    setUrl("/auth/login?provider=google&error=Google+sign-in+was+cancelled.");
    render(<Harness />);

    await waitFor(() =>
      expect(screen.getByTestId("error")).toHaveTextContent(
        "Google sign-in was cancelled.",
      ),
    );
    expect(window.location.search).toBe("");
  });

  it("leaves the page clean after a successful callback", async () => {
    setUrl("/auth/login?provider=google");
    render(<Harness />);

    await waitFor(() => expect(window.location.search).toBe(""));
    expect(screen.getByTestId("error")).toHaveTextContent("");
  });

  it("does nothing on a normal visit", () => {
    setUrl("/auth/login");
    render(<Harness />);

    expect(screen.getByTestId("error")).toHaveTextContent("");
    expect(window.location.search).toBe("");
  });
});

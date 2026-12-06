import { useEffect } from "react";
import { GOOGLE_AUTH } from "@/data/routes";

/**
 * Google sign-in runs in this tab, not a popup.
 *
 * Google's sign-in page severs `window.opener` (verified in Chrome: it is null
 * on accounts.google.com, and the opener's handle is already closed), so a
 * popup can never report back. The backend callback sets the refresh cookie
 * and redirects to `/auth/login?provider=google`; `AuthProvider` then picks the
 * cookie up, fetches the user and redirects to the dashboard.
 *
 * This hook only starts the flow and surfaces `?error=` when it failed.
 */
export default function useOAuth(
  setError: React.Dispatch<React.SetStateAction<string | undefined>>,
) {
  const loginWithGoogle = () => {
    setError(undefined);
    window.location.assign(GOOGLE_AUTH);
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("provider") !== "google") return;

    const message = params.get("error");

    // Drop the query so a refresh does not replay a stale error.
    window.history.replaceState({}, "", window.location.pathname);

    if (message) setError(message);
  }, [setError]);

  return {
    loginWithGoogle,
  };
}

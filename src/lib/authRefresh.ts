import { AUTH_REFRESH_TOKEN } from "@/data/routes";
import api from "./api";

let refreshPromise: Promise<string> | null = null;

/**
 * Refreshes the access token once, even when several requests receive a 401
 * at the same time. The server rotates the refresh cookie on every call, so
 * parallel refreshes would invalidate each other.
 */
export const refreshAccessToken = (): Promise<string> => {
  if (!refreshPromise) {
    refreshPromise = api
      .post(AUTH_REFRESH_TOKEN)
      .then(({ data }) => {
        const accessToken = data?.data?.accessToken;
        if (typeof accessToken !== "string") {
          throw new Error("Invalid refresh response");
        }
        return accessToken;
      })
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
};

/** Test seam; only used by unit tests. */
export const resetRefreshPromise = () => {
  refreshPromise = null;
};

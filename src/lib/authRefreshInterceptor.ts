import { AUTH_REFRESH_TOKEN } from "@/data/routes";
import type { AxiosError, InternalAxiosRequestConfig } from "axios";
import { refreshAccessToken } from "./authRefresh";

export interface RetryableRequestConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

type RetryingClient = (config: InternalAxiosRequestConfig) => Promise<unknown>;

type AuthRefreshHandlers = {
  onToken: (token: string) => void;
  onRefreshFailed: () => void;
};

/**
 * Response interceptor body. When a normal API call returns 401 it refreshes
 * the access token once and replays the original request with the new token.
 * Refresh calls and already-retried requests are never retried again.
 *
 * Kept separate from the provider so the retry behaviour can be unit tested.
 */
export const createAuthRefreshInterceptor =
  (
    client: RetryingClient,
    { onToken, onRefreshFailed }: AuthRefreshHandlers,
    refresh: () => Promise<string> = refreshAccessToken,
  ) =>
  async (error: AxiosError): Promise<unknown> => {
    const originalRequest = error.config as
      | RetryableRequestConfig
      | undefined;

    if (!originalRequest) return Promise.reject(error);
    if (originalRequest.url === AUTH_REFRESH_TOKEN) return Promise.reject(error);
    if (originalRequest._retry) return Promise.reject(error);
    if (error.response?.status !== 401) return Promise.reject(error);

    let accessToken: string;

    try {
      accessToken = await refresh();
    } catch (refreshError) {
      onRefreshFailed();
      return Promise.reject(refreshError);
    }

    onToken(accessToken);

    originalRequest._retry = true;
    originalRequest.headers.Authorization = `Bearer ${accessToken}`;

    return client(originalRequest);
  };

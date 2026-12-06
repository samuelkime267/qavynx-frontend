import { AUTH_REFRESH_TOKEN } from "@/data/routes";
import { createAuthRefreshInterceptor } from "@/lib/authRefreshInterceptor";
import type { AxiosError } from "axios";
import { describe, expect, it, vi } from "vitest";

type RequestConfig = {
  url: string;
  headers: Record<string, string>;
  _retry?: boolean;
};

const makeError = (
  config: RequestConfig | undefined,
  status = 401,
): AxiosError =>
  ({
    config,
    response: { status },
  }) as unknown as AxiosError;

const makeConfig = (overrides: Partial<RequestConfig> = {}): RequestConfig => ({
  url: "/transaction",
  headers: {},
  ...overrides,
});

describe("createAuthRefreshInterceptor", () => {
  it("refreshes once, sets the new header and replays the request", async () => {
    const config = makeConfig();
    const client = vi.fn().mockResolvedValue({ data: "ok" });
    const refresh = vi.fn().mockResolvedValue("new-token");
    const onToken = vi.fn();
    const interceptor = createAuthRefreshInterceptor(
      client,
      { onToken, onRefreshFailed: vi.fn() },
      refresh,
    );

    await expect(interceptor(makeError(config))).resolves.toEqual({
      data: "ok",
    });

    expect(refresh).toHaveBeenCalledTimes(1);
    expect(onToken).toHaveBeenCalledWith("new-token");
    expect(config._retry).toBe(true);
    expect(config.headers.Authorization).toBe("Bearer new-token");
    expect(client).toHaveBeenCalledWith(config);
  });

  it("ignores non-401 errors", async () => {
    const config = makeConfig();
    const client = vi.fn();
    const refresh = vi.fn();
    const interceptor = createAuthRefreshInterceptor(
      client,
      { onToken: vi.fn(), onRefreshFailed: vi.fn() },
      refresh,
    );

    await expect(interceptor(makeError(config, 500))).rejects.toBeDefined();
    expect(refresh).not.toHaveBeenCalled();
    expect(client).not.toHaveBeenCalled();
  });

  it("does not refresh when the failing call is the refresh endpoint", async () => {
    const config = makeConfig({ url: AUTH_REFRESH_TOKEN });
    const client = vi.fn();
    const refresh = vi.fn();
    const interceptor = createAuthRefreshInterceptor(
      client,
      { onToken: vi.fn(), onRefreshFailed: vi.fn() },
      refresh,
    );

    await expect(interceptor(makeError(config))).rejects.toBeDefined();
    expect(refresh).not.toHaveBeenCalled();
  });

  it("does not retry a request twice", async () => {
    const config = makeConfig({ _retry: true });
    const client = vi.fn();
    const refresh = vi.fn();
    const interceptor = createAuthRefreshInterceptor(
      client,
      { onToken: vi.fn(), onRefreshFailed: vi.fn() },
      refresh,
    );

    await expect(interceptor(makeError(config))).rejects.toBeDefined();
    expect(refresh).not.toHaveBeenCalled();
    expect(client).not.toHaveBeenCalled();
  });

  it("clears the session when the refresh itself fails", async () => {
    const refreshError = new Error("refresh failed");
    const client = vi.fn();
    const refresh = vi.fn().mockRejectedValue(refreshError);
    const onRefreshFailed = vi.fn();
    const interceptor = createAuthRefreshInterceptor(
      client,
      { onToken: vi.fn(), onRefreshFailed },
      refresh,
    );

    await expect(interceptor(makeError(makeConfig()))).rejects.toBe(
      refreshError,
    );
    expect(onRefreshFailed).toHaveBeenCalledTimes(1);
    expect(client).not.toHaveBeenCalled();
  });
});

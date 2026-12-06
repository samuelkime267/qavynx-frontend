import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const { postMock } = vi.hoisted(() => ({ postMock: vi.fn() }));

vi.mock("@/lib/api", () => ({
  default: { post: postMock },
}));

import { refreshAccessToken, resetRefreshPromise } from "@/lib/authRefresh";

const refreshResponse = (accessToken: unknown) => ({
  data: { success: true, message: "ok", data: { accessToken } },
});

describe("refreshAccessToken", () => {
  beforeEach(() => {
    resetRefreshPromise();
    postMock.mockReset();
  });

  afterEach(() => {
    resetRefreshPromise();
  });

  it("reads the access token from the response envelope", async () => {
    postMock.mockResolvedValue(refreshResponse("token-1"));

    await expect(refreshAccessToken()).resolves.toBe("token-1");
    expect(postMock).toHaveBeenCalledTimes(1);
  });

  it("coalesces concurrent refreshes into a single request", async () => {
    postMock.mockResolvedValue(refreshResponse("shared-token"));

    const results = await Promise.all([
      refreshAccessToken(),
      refreshAccessToken(),
      refreshAccessToken(),
    ]);

    expect(postMock).toHaveBeenCalledTimes(1);
    expect(results).toEqual(["shared-token", "shared-token", "shared-token"]);
  });

  it("rejects when the response has no access token", async () => {
    postMock.mockResolvedValue(refreshResponse(undefined));

    await expect(refreshAccessToken()).rejects.toThrow(
      "Invalid refresh response",
    );
  });

  it("starts a new request once the previous one settles", async () => {
    postMock
      .mockResolvedValueOnce(refreshResponse("first"))
      .mockResolvedValueOnce(refreshResponse("second"));

    await expect(refreshAccessToken()).resolves.toBe("first");
    await expect(refreshAccessToken()).resolves.toBe("second");
    expect(postMock).toHaveBeenCalledTimes(2);
  });

  it("allows a retry after a failed refresh", async () => {
    postMock
      .mockRejectedValueOnce(new Error("network"))
      .mockResolvedValueOnce(refreshResponse("recovered"));

    await expect(refreshAccessToken()).rejects.toThrow("network");
    await expect(refreshAccessToken()).resolves.toBe("recovered");
    expect(postMock).toHaveBeenCalledTimes(2);
  });
});

import { afterEach, describe, expect, it, vi } from "vitest";
import type { HomeAssistantAuth } from "@/core/types";
import { freshAccessToken } from "@/core/utils/accessToken";
import { UploadHttpError, uploadOtaFile } from "@/features/firmware/manual/uploadFile";
import { uploadRejectionMessage } from "@/features/firmware/manual/uploadErrors";

const NOW = 1_800_000_000_000;

/** A session like the websocket library's: the token changes when `refreshAccessToken` runs. */
function session(over: Partial<HomeAssistantAuth> = {}, refreshedTo = "fresh") {
  const auth: HomeAssistantAuth & { refreshes: number } = {
    refreshes: 0,
    accessToken: "stale",
    data: { access_token: "stale", expires: NOW + 25 * 60_000 },
    refreshAccessToken: async () => {
      auth.refreshes += 1;
      auth.accessToken = refreshedTo;
      auth.data = { access_token: refreshedTo, expires: NOW + 30 * 60_000 };
    },
    ...over,
  };
  return auth;
}

describe("freshAccessToken", () => {
  it("keeps a token that is good for a while, without a refresh", async () => {
    const auth = session();
    expect(await freshAccessToken(auth, { now: NOW })).toBe("stale");
    expect(auth.refreshes).toBe(0);
  });

  it("refreshes a token that expired, or is about to, so a page open for hours still uploads", async () => {
    const gone = session({ data: { access_token: "stale", expires: NOW - 1 } });
    expect(await freshAccessToken(gone, { now: NOW })).toBe("fresh");
    const dying = session({ data: { access_token: "stale", expires: NOW + 30_000 } });
    expect(await freshAccessToken(dying, { now: NOW })).toBe("fresh");
    expect(await freshAccessToken(session({ expired: true }), { now: NOW })).toBe("fresh");
  });

  it("can be forced, and falls back to what it has when refreshing fails", async () => {
    const forced = session();
    expect(await freshAccessToken(forced, { force: true, now: NOW })).toBe("fresh");
    const broken = session({
      data: { access_token: "stale", expires: NOW - 1 },
      refreshAccessToken: async () => {
        throw new Error("offline");
      },
    });
    expect(await freshAccessToken(broken, { now: NOW })).toBe("stale");
    expect(await freshAccessToken(undefined)).toBe("");
  });
});

describe("upload wording", () => {
  it("tells the owner what to do about a session that is no longer accepted", () => {
    expect(uploadRejectionMessage(401)).toMatch(/Reload the page/);
  });
});

/** Answers each request with the next scripted status and remembers the Authorization header it was sent. */
function fakeXhr(statuses: number[]) {
  const sent: { token: string | null }[] = [];
  class FakeXhr {
    status = 0;
    responseText = "";
    headers: Record<string, string> = {};
    upload: { onprogress: ((e: unknown) => void) | null } = { onprogress: null };
    onload: (() => void) | null = null;
    onerror: (() => void) | null = null;
    open() {}
    setRequestHeader(name: string, value: string) {
      this.headers[name] = value;
    }
    send() {
      const status = statuses.shift() ?? 200;
      sent.push({ token: this.headers.Authorization ?? null });
      queueMicrotask(() => {
        this.status = status;
        this.responseText = status === 200 ? JSON.stringify({ success: true, staging_id: "st-1" }) : "401: Unauthorized";
        this.onload?.();
      });
    }
  }
  vi.stubGlobal("XMLHttpRequest", FakeXhr);
  return sent;
}

describe("uploadOtaFile", () => {
  afterEach(() => vi.unstubAllGlobals());
  const file = new File([new Uint8Array(8)], "fw.ota.bin");

  it("sends a token that is valid now", async () => {
    const sent = fakeXhr([200]);
    const auth = session({ data: { access_token: "stale", expires: Date.now() - 1 } });
    expect(await uploadOtaFile(file, auth, () => {})).toBe("st-1");
    expect(sent).toEqual([{ token: "Bearer fresh" }]);
  });

  it("answers a 401 with one more try on a forcibly refreshed token", async () => {
    const sent = fakeXhr([401, 200]);
    const auth = session({ data: { access_token: "stale", expires: Date.now() + 25 * 60_000 } });
    expect(await uploadOtaFile(file, auth, () => {})).toBe("st-1");
    expect(sent.map((s) => s.token)).toEqual(["Bearer stale", "Bearer fresh"]);
    expect(auth.refreshes).toBe(1);
  });

  it("reports a second 401 as it is, instead of looping", async () => {
    const sent = fakeXhr([401, 401, 200]);
    await expect(uploadOtaFile(file, session(), () => {})).rejects.toMatchObject({
      status: 401,
      message: expect.stringContaining("Reload the page"),
    });
    expect(sent).toHaveLength(2);
  });

  it("does not retry other refusals", async () => {
    const sent = fakeXhr([413]);
    await expect(uploadOtaFile(file, session(), () => {})).rejects.toBeInstanceOf(UploadHttpError);
    expect(sent).toHaveLength(1);
  });
});

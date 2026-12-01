import { describe, expect, it } from "vitest";
import { uploadRejectionMessage } from "@/features/firmware/manual/uploadErrors";

describe("uploadRejectionMessage", () => {
  it("explains a plain 413 as a proxy limit and says what to raise", () => {
    const msg = uploadRejectionMessage(413);
    expect(msg).toContain("proxy in front of Home Assistant");
    expect(msg).toContain("4 MB");
    expect(msg).toContain("client_max_body_size");
  });

  it("keeps the status for any other refusal", () => {
    expect(uploadRejectionMessage(502)).toBe("Server upload rejected with HTTP 502");
  });
});

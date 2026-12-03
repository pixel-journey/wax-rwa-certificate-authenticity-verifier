import { describe, expect, it } from "vitest";
import { demoScan, missingFields } from "./scan";

describe("certificate scan", () => {
  it("never claims verification", () => {
    expect(demoScan()).toEqual({
      demo: true,
      verified: false,
      reason: "no camera and no AtomicAssets row",
    });
  });

  it("reports one missing field of two", () => {
    const row = missingFields(["issuer", "serial"], { issuer: "acme", serial: "  " });
    expect(row).toEqual({
      ok: true,
      missing: ["serial"],
      filled: 1,
      total: 2,
    });
  });
});

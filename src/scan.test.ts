import { describe, expect, it } from "vitest";
import { demoScan, isComplete, isIncomplete, missingFields } from "./scan";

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
    expect(isComplete(["issuer", "serial"], { issuer: "acme", serial: "  " })).toEqual({
      ok: true,
      complete: false,
    });
    expect(isIncomplete(["issuer", "serial"], { issuer: "acme", serial: "  " })).toEqual({
      ok: true,
      incomplete: true,
    });
    expect(isComplete(["issuer", "serial"], { issuer: "acme", serial: "A-1" })).toEqual({
      ok: true,
      complete: true,
    });
    expect(isIncomplete(["issuer", "serial"], { issuer: "acme", serial: "A-1" })).toEqual({
      ok: true,
      incomplete: false,
    });
  });
});

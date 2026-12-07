import { describe, expect, it } from "vitest";
import { isIncomplete, missingCount, missingFields } from "./scan";

describe("missingCount", () => {
  it("counts blank required keys", () => {
    const required = ["issuer", "serial", "issued_at"];
    const have = { issuer: "alice", serial: "", issued_at: "2026-01-01" };
    expect(missingFields(required, have)).toEqual({
      ok: true,
      missing: ["serial"],
      filled: 2,
      total: 3,
    });
    expect(missingCount(required, have)).toEqual({ ok: true, count: 1 });
    expect(isIncomplete(required, have)).toEqual({ ok: true, incomplete: true });
  });
});

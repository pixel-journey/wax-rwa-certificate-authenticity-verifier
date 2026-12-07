import { describe, expect, it } from "vitest";
import { isComplete, isEmptyCertificate, isIncomplete } from "./scan";

describe("isEmptyCertificate", () => {
  it("is true when every required field is blank", () => {
    const required = ["issuer", "serial"];
    const have = { issuer: "", serial: "  " };
    expect(isEmptyCertificate(required, have)).toEqual({ ok: true, empty: true });
    expect(isIncomplete(required, have)).toEqual({ ok: true, incomplete: true });
    expect(isComplete(required, have)).toEqual({ ok: true, complete: false });
  });
});

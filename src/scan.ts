/**
 * Certificate field checklist (educational).
 * There is no camera and no AtomicAssets row. This cannot verify a tag.
 */

export type DemoScan = {
  demo: true;
  verified: false;
  reason: "no camera and no AtomicAssets row";
};

export function demoScan(): DemoScan {
  return {
    demo: true,
    verified: false,
    reason: "no camera and no AtomicAssets row",
  };
}

const KEY = /^[a-z][a-z0-9_]{0,31}$/;

/**
 * Which required certificate keys are missing or blank.
 * Does not verify signatures, issuers, or chain state.
 */
export function missingFields(
  required: readonly string[],
  have: Readonly<Record<string, string>>
): { ok: false; reason: string } | { ok: true; missing: string[]; filled: number; total: number } {
  if (required.length < 1 || required.length > 16) {
    return { ok: false, reason: "pass 1 to 16 keys" };
  }
  const seen = new Set<string>();
  for (const key of required) {
    if (!KEY.test(key)) return { ok: false, reason: `${key} is not a field name` };
    if (seen.has(key)) return { ok: false, reason: `${key} is repeated` };
    seen.add(key);
  }
  const missing = required.filter((key) => {
    const value = have[key];
    return typeof value !== "string" || value.trim() === "";
  });
  return {
    ok: true,
    missing,
    filled: required.length - missing.length,
    total: required.length,
  };
}

/** True when every required key is present and non-blank. */
export function isComplete(
  required: readonly string[],
  have: Readonly<Record<string, string>>
): { ok: false; reason: string } | { ok: true; complete: boolean } {
  const row = missingFields(required, have);
  if (!row.ok) return row;
  return { ok: true, complete: row.missing.length === 0 };
}

/** True when at least one required key is missing or blank. */
export function isIncomplete(
  required: readonly string[],
  have: Readonly<Record<string, string>>
): { ok: false; reason: string } | { ok: true; incomplete: boolean } {
  const row = isComplete(required, have);
  if (!row.ok) return row;
  return { ok: true, incomplete: !row.complete };
}

/** True when no required key is filled (all missing or blank). */
export function isEmptyCertificate(
  required: readonly string[],
  have: Readonly<Record<string, string>>
): { ok: false; reason: string } | { ok: true; empty: boolean } {
  const row = missingFields(required, have);
  if (!row.ok) return row;
  return { ok: true, empty: row.filled === 0 };
}

/** How many required keys are still missing or blank. */
export function missingCount(
  required: readonly string[],
  have: Readonly<Record<string, string>>
): { ok: false; reason: string } | { ok: true; count: number } {
  const row = missingFields(required, have);
  if (!row.ok) return row;
  return { ok: true, count: row.missing.length };
}

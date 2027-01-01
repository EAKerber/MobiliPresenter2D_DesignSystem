import test from "node:test";
import assert from "node:assert/strict";
import { contrastRatio, verifyRecordedContrast } from "../scripts/verify-contextual-contrast.mjs";

const context = { selector: ".sample", foreground: "#292723", background: "#F0EDE8", contrast: "12.77:1" };

test("relative luminance and recorded ratios are reproducible", () => {
  assert.equal(contrastRatio("#000000", "#FFFFFF"), 21);
  assert.equal(contrastRatio("#123456", "#123456"), 1);
  verifyRecordedContrast(context, 4.5);
  verifyRecordedContrast({ ...context, background: "#E8E3DC", contrast: "11.68:1" }, 4.5);
});

test("rejects fabricated ratios, insufficient contrast and unsupported colors", () => {
  assert.throws(() => verifyRecordedContrast({ ...context, contrast: "13.00:1" }, 4.5), /Recorded contrast/);
  assert.throws(() => verifyRecordedContrast({ ...context, foreground: context.background }, 4.5), /below threshold/);
  assert.throws(() => verifyRecordedContrast({ ...context, background: "transparent" }, 4.5), /opaque sRGB/);
  assert.throws(() => verifyRecordedContrast(context, NaN), /threshold/);
});

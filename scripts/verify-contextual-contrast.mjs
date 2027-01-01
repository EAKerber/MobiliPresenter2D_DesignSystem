import assert from "node:assert/strict";

// WCAG relative luminance for opaque sRGB colors.
export function contrastRatio(foreground, background) {
  const luminance = hex => {
    assert.match(hex, /^#[0-9a-fA-F]{6}$/, "Expected opaque sRGB hex color");
    const rgb = hex.slice(1).match(/.{2}/g).map(x => parseInt(x, 16) / 255)
      .map(x => x <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4);
    return .2126 * rgb[0] + .7152 * rgb[1] + .0722 * rgb[2];
  };
  const a = luminance(foreground), b = luminance(background);
  return (Math.max(a, b) + .05) / (Math.min(a, b) + .05);
}

export function verifyRecordedContrast(context, minimum) {
  assert.ok(Number.isFinite(minimum) && minimum >= 1, "Invalid contrast threshold");
  const ratio = contrastRatio(context.foreground, context.background);
  assert.ok(ratio >= minimum, "Contrast below threshold: " + context.selector);
  assert.equal(context.contrast, ratio.toFixed(2) + ":1",
    "Recorded contrast differs from measured colors: " + context.selector);
}

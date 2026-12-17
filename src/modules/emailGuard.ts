const SHIFT = 7;

// Offset-encoded character sequence so no literal email string appears in static HTML or compiled JS bundles.
const EMAIL_CODES: readonly number[] = [
  107, 104, 117, 112, 108, 115, 108, 53, 106, 108, 115, 108, 122, 123, 112, 117, 118, 53, 56, 64,
  64, 60, 71, 110, 116, 104, 112, 115, 53, 106, 118, 116,
];

let cached: string | null = null;

export function getContactEmail(): string {
  if (cached) return cached;
  cached = String.fromCharCode(...EMAIL_CODES.map((code) => code - SHIFT));
  return cached;
}

export function injectContactEmail(template: string): string {
  return template.replace(/\{email\}/g, getContactEmail());
}

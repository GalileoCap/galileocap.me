// The one email address this public site and repo may show.
export const PUBLIC_EMAIL = "hi@galileocap.me";

const EMAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;

/** Every email address in `text` other than the public one. */
export function foreignEmails(text) {
  return [...text.matchAll(EMAIL)].map((m) => m[0]).filter((a) => a.toLowerCase() !== PUBLIC_EMAIL);
}

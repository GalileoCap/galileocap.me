// Every link that leaves the site opens in a new tab.

const LINK = /<a\s[^>]*>/gi;
const EXTERNAL = /\shref=["']?https?:/i;
const NEW_TAB = /\starget=["']?_blank\b/i;

/** The opening tags of external links in `html` that would replace the current page. */
export function sameTabLinks(html) {
  return [...html.matchAll(LINK)].map((m) => m[0]).filter((tag) => EXTERNAL.test(tag) && !NEW_TAB.test(tag));
}

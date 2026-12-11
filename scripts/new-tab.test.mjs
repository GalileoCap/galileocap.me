// The gate's planted cases: an external link without target is caught; new-tab,
// mail and in-page links pass.
import assert from "node:assert/strict";
import { test } from "node:test";
import { sameTabLinks } from "./new-tab.mjs";

test("an external link that replaces the page is caught", { timeout: 2000 }, () => {
  assert.deepEqual(sameTabLinks('<a href="https://example.com">x</a>'), ['<a href="https://example.com">']);
});

test("new-tab, mail and in-page links pass", { timeout: 2000 }, () => {
  const html =
    '<a href="https://example.com" target="_blank" rel="noopener">x</a><a href="mailto:hi@galileocap.me">m</a><a href="#work">w</a>';
  assert.deepEqual(sameTabLinks(html), []);
});

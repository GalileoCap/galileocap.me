// The gate's planted cases: a private address is caught, the public one passes.
import assert from "node:assert/strict";
import { test } from "node:test";
import { foreignEmails } from "./public-email.mjs";

// Joined at run time so this file does not trip the gate it tests.
const planted = ["someone.private", "gmail.com"].join("@");

test("an address other than the public one is caught", { timeout: 2000 }, () => {
  assert.deepEqual(foreignEmails(`<a href="mailto:${planted}">x</a>`), [planted]);
});

test("the public address passes, in any case", { timeout: 2000 }, () => {
  assert.deepEqual(foreignEmails("mailto:hi@galileocap.me and Hi@GalileoCap.me"), []);
});

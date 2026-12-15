import test from "node:test";
import assert from "node:assert/strict";
import { normalizeFormEndpoint } from "../lib/contact-config.mjs";

test("static form requires a public HTTPS endpoint without embedded credentials or recipient", () => {
  assert.equal(normalizeFormEndpoint("https://forms.example.com/f/abc"), "https://forms.example.com/f/abc");
  for (const value of [undefined, "", "/api/contact", "mailto:owner@example.com", "http://forms.example.com/f/abc", "https://secret@forms.example.com/f/abc", "https://forms.example.com/owner@example.com"]) {
    assert.equal(normalizeFormEndpoint(value), undefined);
  }
});

import assert from "node:assert/strict";
import test from "node:test";
import {
  DEV_ORIGIN,
  requireProductionOrigin,
  resolveProductionOrigin,
} from "../src/config/site-origin.ts";

test("keeps production origin unset and reserves localhost for development", () => {
  assert.equal(resolveProductionOrigin(undefined), undefined);
  assert.equal(resolveProductionOrigin("   "), undefined);
  assert.equal(DEV_ORIGIN, "http://localhost:4321");
});

test("normalizes an approved HTTPS origin", () => {
  assert.equal(resolveProductionOrigin(" https://portfolio.dev/ "), "https://portfolio.dev");
});

test("rejects insecure, incomplete, placeholder, local, and preview origins", () => {
  for (const value of [
    "not a URL",
    "http://portfolio.dev",
    "https://portfolio.dev/path",
    "https://portfolio.dev/?preview=1",
    "https://user:password@portfolio.dev",
    "https://localhost",
    "https://singlelabel",
    "https://127.0.0.1",
    "https://portfolio.test",
    "https://example.com",
    "https://lucenta.xocoweb.workers.dev",
  ]) {
    assert.throws(() => resolveProductionOrigin(value));
  }
});

test("requires a production origin for release checks", () => {
  assert.throws(() => requireProductionOrigin(undefined), /SITE_URL is required/);
  assert.equal(requireProductionOrigin("https://portfolio.dev"), "https://portfolio.dev");
});

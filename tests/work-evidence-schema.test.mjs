import assert from "node:assert/strict";
import test from "node:test";
import { workClaimSchema, workEvidenceTableSchema } from "../src/lib/work-evidence-schema.ts";

const table = {
  caption: "Illustrative fixture by locale",
  period: "fixture period",
  unit: "availability",
  status: "prepared",
  headers: ["Set", "RU", "UZ"],
  rows: [{ label: "Content", values: ["present", "present"] }],
};

test("requires a metric, period and non-URL source ID for measured claims", () => {
  const claim = { status: "measured-seo-result", statement: "Fixture claim" };
  assert.equal(workClaimSchema.safeParse(claim).success, false);
  assert.equal(
    workClaimSchema.safeParse({
      ...claim,
      metric: "fixture metric",
      period: "fixture period",
      sourceId: "https://private.example/source",
    }).success,
    false,
  );
  assert.equal(
    workClaimSchema.safeParse({
      ...claim,
      metric: "fixture metric",
      period: "fixture period",
      sourceId: "fixture.source-1",
    }).success,
    true,
  );
});

test("rejects statuses outside the explicit claim enum", () => {
  assert.equal(
    workClaimSchema.safeParse({ status: "implemented", statement: "Fixture claim" }).success,
    false,
  );
});

test("accepts a static evidence table with explicit period, unit and status", () => {
  assert.equal(workEvidenceTableSchema.safeParse(table).success, true);
});

test("rejects comparison rows that do not match the table columns", () => {
  const invalid = {
    ...table,
    rows: [{ label: "Content", values: ["present"] }],
  };
  assert.equal(workEvidenceTableSchema.safeParse(invalid).success, false);
});

test("requires a metric and traceable source ID for measured SEO tables", () => {
  const measured = { ...table, status: "measured-seo-result" };
  assert.equal(workEvidenceTableSchema.safeParse(measured).success, false);
  assert.equal(
    workEvidenceTableSchema.safeParse({
      ...measured,
      metric: "fixture metric",
      sourceId: "fixture.source-1",
    }).success,
    true,
  );
});

test("does not retain an unrecognized private source URL", () => {
  const parsed = workEvidenceTableSchema.parse({
    ...table,
    source: "https://private.example/internal-sheet",
  });
  assert.equal("source" in parsed, false);
});

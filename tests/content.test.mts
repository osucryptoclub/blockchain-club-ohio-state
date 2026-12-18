import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { cohorts } from "../src/content/cohorts.ts";
import { people } from "../src/content/people.ts";

const unique = (values: string[]) => new Set(values).size === values.length;

test("people have unique ids and every photo exists", () => {
  assert.ok(unique(people.map((p) => p.id)), "two people share an id");
  for (const p of people) {
    if (p.photo) assert.ok(existsSync(`public${p.photo}`), `${p.name}: no file at public${p.photo}`);
  }
});

test("cohorts have unique slugs and a full home page entry", () => {
  assert.ok(unique(cohorts.map((c) => c.slug)), "two cohorts share a slug");
  for (const c of cohorts) {
    assert.match(c.slug, /^[a-z-]+$/, `${c.name}: slug must be lowercase letters and dashes`);
    assert.ok(c.description.length > 0, `${c.name}: missing description`);
    assert.equal(c.highlights.length, 3, `${c.name}: needs exactly three highlights`);
  }
});

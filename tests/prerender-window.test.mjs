import test from "node:test";
import assert from "node:assert/strict";

import { withinPrerenderWindow } from "../lib/prerender-window.ts";

const dateOf = (item) => item.date;
const at = (...dates) => dates.map((date) => ({ date }));

test("keeps exactly the requested number of days, newest included", () => {
  const items = at("2027-01-02", "2027-01-01", "2026-12-31", "2026-12-30");
  assert.deepEqual(withinPrerenderWindow(items, dateOf, 3), items.slice(0, 3));
});

test("counts from the newest item, whatever the input order", () => {
  const items = at("2020-01-01", "2020-03-01", "2020-02-29");
  assert.deepEqual(withinPrerenderWindow(items, dateOf, 2), at("2020-03-01", "2020-02-29"));
});

test("an empty index yields no pages", () => {
  assert.deepEqual(withinPrerenderWindow([], dateOf), []);
});

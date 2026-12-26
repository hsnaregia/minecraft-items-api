import test from "node:test";
import assert from "node:assert/strict";

import {
  chooseRandomItemIndex,
  getItemViewModel,
  normalizeItems,
} from "../item-utils.mjs";

test("normalizes valid item arrays and drops invalid entries", () => {
  const values = [
    { name: "Stone" },
    null,
    "dirt",
    ["not", "an", "item"],
    { name: "Dirt" },
  ];

  assert.deepEqual(normalizeItems(values), [
    { name: "Stone" },
    { name: "Dirt" },
  ]);
  assert.deepEqual(normalizeItems(null), []);
  assert.deepEqual(normalizeItems({ items: [] }), []);
});

test("creates safe display values for complete and incomplete API records", () => {
  assert.deepEqual(
    getItemViewModel({ name: "  Diamond  ", description: "  Rare gem ", image: " /diamond.png " }),
    {
      name: "Diamond",
      description: "Rare gem",
      image: "/diamond.png",
    }
  );

  assert.deepEqual(getItemViewModel({}), {
    name: "Name not available",
    description: "No description available",
    image: null,
  });
  assert.deepEqual(getItemViewModel(null), {
    name: "Name not available",
    description: "No description available",
    image: null,
  });
});

test("chooses a valid index for a non-empty item list", () => {
  assert.equal(chooseRandomItemIndex(4, -1, () => 0), 0);
  assert.equal(chooseRandomItemIndex(4, -1, () => 0.99), 3);
  assert.equal(chooseRandomItemIndex(1, -1, () => 0.5), 0);
});

test("avoids returning the previous index when more than one item exists", () => {
  assert.equal(chooseRandomItemIndex(4, 2, () => 0.5), 3);
  assert.equal(chooseRandomItemIndex(4, 3, () => 0.99), 0);
});

test("handles empty lists and invalid random values", () => {
  assert.equal(chooseRandomItemIndex(0, -1), -1);
  assert.equal(chooseRandomItemIndex(-1, -1), -1);
  assert.equal(chooseRandomItemIndex(2.5, -1), -1);
  assert.equal(chooseRandomItemIndex(3, -1, () => Number.NaN), 0);
  assert.equal(chooseRandomItemIndex(3, -1, () => 1), 2);
});

import { describe, it, expect } from "vitest";

import {
  isValidItem,
  isValidItemArray,
  getIds,
  getCategories,
  getSkus,
  getFruits,
  getItemsByCategory,
  getCheapItems,
  countItems,
  getTotalCost,
  getMostExpensiveItem,
} from "./index.js";

//test cases:
const testCase1 = [
  { id: 1, name: "itemA", price: 0.99, category: "A", quantity: 1 },
  { id: 2, name: "itemB", price: 1.99, category: "B", quantity: 2 },
  { id: 3, name: "itemC", price: 2.99, category: "C", quantity: 3 },
  { id: 4, name: "itemD", price: 3.99, category: "D", quantity: 4 },
  { id: 5, name: "itemE", price: 4.99, category: "E", quantity: 5 },
  { id: 6, name: "itemF", price: 5.99, category: "F", quantity: 6 },
  { id: 7, name: "itemG", price: 6.99, category: "G", quantity: 7 },
  { id: 8, name: "itemH", price: 7.99, category: "H", quantity: 8 },
];

const testCase2 = [
  { id: 1, name: "apple", price: 1.75, category: "fruit", quantity: 100 },
  { id: 3, name: "banana", price: 0.25, category: "fruit", quantity: 137 },
  { id: 5, name: "orange", price: 1.0, category: "fruit", quantity: 10 },
  { id: 91, name: "broccoli", price: 3.0, category: "vegetable", quantity: 67 },
  { id: 47, name: "carrots", price: 2.25, category: "vegetable", quantity: 94 },
  { id: 82, name: "milk", price: 5.75, category: "dairy", quantity: 90 },
  { id: 6, name: "cheddar", price: 4.0, category: "dairy", quantity: 63 },
  { id: 101, name: "sourdough", price: 5.5, category: "grains", quantity: 81 },
];

const testCase3 = [];

const testCase4 = [
  { id: "1", name: "apple", price: 1.75, category: "fruit", quantity: 100 },
  { id: 1, name: 111111111, price: 1.75, category: "fruit", quantity: 100 },
  { id: 1, name: "apple", price: "1.75", category: "fruit", quantity: 100 },
  { id: 1, name: "apple", price: 1.75, category: 111111111, quantity: 100 },
  { id: 1, name: "apple", price: 1.75, category: "fruit", quantity: "100" },
];

const testCase5 = [
  { badParam1: 1, badParam2: 2, badParam3: 3, badParam4: 4, badParam4: 5 },
  { badParam1: 2, badParam2: 3, badParam3: 4, badParam4: 5, badParam4: 6 },
  { badParam1: 3, badParam2: 4, badParam3: 5, badParam4: 6, badParam4: 7 },
  { badParam1: 4, badParam2: 5, badParam3: 6, badParam4: 7, badParam4: 8 },
  { badParam1: 5, badParam2: 6, badParam3: 7, badParam4: 8, badParam4: 9 },
  { badParam1: 6, badParam2: 7, badParam3: 8, badParam4: 9, badParam4: 0 },
  { badParam1: 7, badParam2: 8, badParam3: 9, badParam4: 0, badParam4: 1 },
  { badParam1: 8, badParam2: 9, badParam3: 0, badParam4: 1, badParam4: 2 },
];

//descriptions
describe("isValidItem", function () {
  it("returns true if given a valid item", function () {
    expect(isValidItem(testCase1[0])).toBe(true);
    expect(isValidItem(testCase2[0])).toBe(true);
    expect(isValidItem(testCase2[1])).toBe(true);
  });
  it("returns false if id is not a number", function () {
    expect(isValidItem(testCase4[0])).toBe(false);
  });
  it("returns false if name is not a string", function () {
    expect(isValidItem(testCase4[0])).toBe(false);
  });
  it("returns false if price is not a number", function () {
    expect(isValidItem(testCase4[0])).toBe(false);
  });
  it("returns false if category is not a number", function () {
    expect(isValidItem(testCase4[0])).toBe(false);
  });
  it("returns false if quantity is not a number", function () {
    expect(isValidItem(testCase4[0])).toBe(false);
  });
});

describe("isValidItemArray", function () {
  it("returns true if given a valid item array", function () {
    expect(isValidItemArray(testCase1)).toBe(true);
    expect(isValidItemArray(testCase2)).toBe(true);
  });
  it("returns true if given an empty array", function () {
    expect(isValidItemArray([])).toBe(true);
  });
  it("returns false if not given an array", function () {
    expect(isValidItemArray({})).toBe(false);
    expect(isValidItemArray(1)).toBe(false);
  });
  it("returns false if array does not contain only Items", function () {
    expect(isValidItemArray(testCase4)).toBe(false);
    expect(isValidItemArray(testCase5)).toBe(false);
  });
});

describe("getIds", function () {
  it("returns the ids of given items", function () {
    expect(getIds(testCase1)).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
    expect(getIds(testCase2)).toEqual([1, 3, 5, 91, 47, 82, 6, 101]);
  });
  it("returns an empty array if given an empty array", function () {
    expect(getIds(testCase3)).toEqual([]);
  });
  it("returns undefined if given an array with invalid element types", function () {
    expect(getIds(testCase4)).toBe(undefined);
    expect(getIds(testCase5)).toBe(undefined);
  });
});

describe("getCategories", function () {
  it("returns the categories of given items", function () {
    expect(getCategories(testCase1)).toEqual([
      "A",
      "B",
      "C",
      "D",
      "E",
      "F",
      "G",
      "H",
    ]);
    expect(getCategories(testCase2)).toEqual([
      "fruit",
      "fruit",
      "fruit",
      "vegetable",
      "vegetable",
      "dairy",
      "dairy",
      "grains",
    ]);
  });
  it("returns an empty array if given an empty array", function () {
    expect(getCategories(testCase3)).toEqual([]);
  });
  it("returns undefined if given an array with invalid element types", function () {
    expect(getCategories(testCase4)).toBe(undefined);
    expect(getCategories(testCase5)).toBe(undefined);
  });
});

describe("getSkus", function () {
  it("returns the SKUs of given items", function () {
    expect(getSkus(testCase1)).toEqual([
      "1#itemA#5",
      "2#itemB#5",
      "3#itemC#5",
      "4#itemD#5",
      "5#itemE#5",
      "6#itemF#5",
      "7#itemG#5",
      "8#itemH#5",
    ]);
    expect(getSkus(testCase2)).toEqual([
      "1#apple#5",
      "3#banana#6",
      "5#orange#6",
      "91#broccoli#8",
      "47#carrots#7",
      "82#milk#4",
      "6#cheddar#7",
      "101#sourdough#9",
    ]);
  });
  it("returns an empty array if given an empty array", function () {
    expect(getSkus(testCase3)).toEqual([]);
  });
  it("returns undefined if given an array with invalid element types", function () {
    expect(getSkus(testCase4)).toBe(undefined);
    expect(getSkus(testCase5)).toBe(undefined);
  });
});

describe("getFruits", function () {
  it("returns all items in the 'fruit' category", function () {
    expect(getFruits(testCase2)).toEqual([
      testCase2[0],
      testCase2[1],
      testCase2[2],
    ]);
  });
  it("returns empty Array if no items in 'fruit' category", function () {
    expect(getFruits(testCase1)).toEqual([]);
  });
  it("returns an empty array if given an empty array", function () {
    expect(getFruits(testCase3)).toEqual([]);
  });
  it("returns undefined if given an array with invalid element types", function () {
    expect(getFruits(testCase4)).toBe(undefined);
    expect(getFruits(testCase5)).toBe(undefined);
  });
});

describe("getItemsByCategory", function () {
  it("returns all items in the given category", function () {
    expect(getItemsByCategory(testCase1, "A")).toEqual([testCase1[0]]);
    expect(getItemsByCategory(testCase2, "fruit")).toEqual([
      testCase2[0],
      testCase2[1],
      testCase2[2],
    ]);
    expect(getItemsByCategory(testCase2, "vegetable")).toEqual([
      testCase2[3],
      testCase2[4],
    ]);
  });
  it("returns empty Array if no items in given category", function () {
    expect(getItemsByCategory(testCase1, "fruits")).toEqual([]);
    expect(getItemsByCategory(testCase2, "A")).toEqual([]);
  });
  it("returns undefined if given an array with invalid element types", function () {
    expect(getItemsByCategory(testCase4, "fruits")).toBe(undefined);
    expect(getItemsByCategory(testCase5, "fruits")).toBe(undefined);
  });
  it("returns undefined if given a category that is not a string", function () {
    expect(getItemsByCategory(testCase1, 1)).toBe(undefined);
    expect(getItemsByCategory(testCase2, true)).toBe(undefined);
  });
});

describe("getCheapItems", function () {
  it("returns all items with a price less than or equal to $2.50", function () {
    expect(getCheapItems(testCase1)).toEqual([testCase1[0], testCase1[1]]);
    expect(getCheapItems(testCase2)).toEqual([
      testCase2[0],
      testCase2[1],
      testCase2[2],
      testCase2[4],
    ]);
  });
  it("returns an empty array if given an empty array", function () {
    expect(getCheapItems(testCase3)).toEqual([]);
  });
  it("returns undefined if given an array with invalid element types", function () {
    expect(getCheapItems(testCase4)).toBe(undefined);
    expect(getCheapItems(testCase5)).toBe(undefined);
  });
});

describe("countItems", function () {
  it("returns the total quantity of all items given", function () {
    expect(countItems(testCase1)).toBe(36);
    expect(countItems(testCase2)).toBe(642);
  });
  it("returns 0 if given an empty array", function () {
    expect(countItems(testCase3)).toBe(0);
  });
  it("returns undefined if given an array with invalid element types", function () {
    expect(countItems(testCase4)).toBe(undefined);
    expect(countItems(testCase5)).toBe(undefined);
  });
});

describe("getTotalCost", function () {
  it("returns the cost of purchasing every single item", function () {
    expect(getTotalCost(testCase1)).toBe(203.64);
    expect(getTotalCost(testCase2)).toBe(1846.75);
  });
  it("returns undefined if given an empty array", function () {
    expect(getTotalCost(testCase3)).toBe(undefined);
  });
  it("returns undefined if given an array with invalid element types", function () {
    expect(getTotalCost(testCase4)).toBe(undefined);
    expect(getTotalCost(testCase5)).toBe(undefined);
  });
});

describe("getMostExpensiveItem", function () {
  it("returns the item with the highest price", function () {
    expect(getMostExpensiveItem(testCase1)).toEqual(testCase1[7]);
    expect(getMostExpensiveItem(testCase2)).toEqual(testCase2[5]);
  });
  it("returns undefined if given an empty array", function () {
    expect(getMostExpensiveItem(testCase3)).toBe(undefined);
  });
  it("returns undefined if given an array with invalid element types", function () {
    expect(getMostExpensiveItem(testCase4)).toBe(undefined);
    expect(getMostExpensiveItem(testCase5)).toBe(undefined);
  });
});

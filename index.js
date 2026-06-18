/**
 * @typedef Item
 * @property {number} id - this item's ID
 * @property {string} name - name of this item
 * @property {number} price - price of this item
 * @property {string} category - the food group this item belongs to
 * @property {number} quantity - number of this item in inventory
 */

/**
 * @type {Item[]}
 * You can use this example array to test your functions.
 */
const INVENTORY = [
  { id: 1, name: "apple", price: 1.75, category: "fruit", quantity: 100 },
  { id: 3, name: "banana", price: 0.25, category: "fruit", quantity: 137 },
  { id: 5, name: "orange", price: 1.0, category: "fruit", quantity: 10 },
  { id: 91, name: "broccoli", price: 3.0, category: "vegetable", quantity: 67 },
  { id: 47, name: "carrots", price: 2.25, category: "vegetable", quantity: 94 },
  { id: 82, name: "milk", price: 5.75, category: "dairy", quantity: 90 },
  { id: 6, name: "cheddar", price: 4.0, category: "dairy", quantity: 63 },
  { id: 101, name: "sourdough", price: 5.5, category: "grains", quantity: 81 },
];

/**
 * @param {Item} item
 * @returns {boolean} true if the given item is an object of the Item class
 */
export function isValidItem(item) {
  if (typeof item !== "object") return false;

  const expectedKeysAndTypes = {
    id: "number",
    name: "string",
    price: "number",
    category: "string",
    quantity: "number",
  };

  for (const keyName in item) {
    if (expectedKeysAndTypes[keyName] !== typeof item[keyName]) {
      return false;
    }
  }

  return true;
}

/**
 * @param {Item[]} items
 * @returns {boolean} true if the all given items are an object of the Item class
 */
export function isValidItemArray(items) {
  if (!Array.isArray(items)) return false;

  for (const item of items) {
    if (!isValidItem(item)) {
      return false;
    }
  }

  return true;
}

/**
 * @param {Item[]} items
 * @returns {number[]} ids of given items
 */
export function getIds(items) {
  if (!isValidItemArray(items)) return undefined;

  return items.map((item) => item.id);
}

/**
 * @param {Item[]} items
 * @returns {string[]} categories of given items
 */
export function getCategories(items) {
  if (!isValidItemArray(items)) return undefined;

  return items.map((item) => item.category);
}

/**
 * Vendors often use SKUs (Stock Keeping Units) to manage their inventory.
 * SKU formats are not standardized, so for this exercise, we will use the format
 * "[id]#[name]#[name length]"
 *
 * For example, the SKU of `{id: 91, name: "broccoli"}` would be "91#broccoli#8"
 * @param {Item[]} items
 * @returns {string[]} SKUs of given items
 */
export function getSkus(items) {
  if (!isValidItemArray(items)) return undefined;

  return items.reduce((acc, cur) => {
    const SKU = `${cur.id}#${cur.name}#${cur.name.length}`;
    acc.push(SKU);
    return acc;
  }, []);
}

/**
 * @param {Item[]} items
 * @returns {Item[]} all items in the "fruit" category
 */
export function getFruits(items) {
  if (!isValidItemArray(items)) return undefined;

  return items.filter((item) => item.category === "fruit");
}

/**
 * @param {Item[]} items
 * @param {string} category
 * @returns {Item[]} all items in the given category
 */
export function getItemsByCategory(items, category) {
  if (!isValidItemArray(items) || typeof category !== "string") {
    return undefined;
  }

  return items.filter((item) => item.category === category);
}

/**
 * An item is considered "cheap" if its price is $2.50 or less.
 * @param {Item[]} items
 * @returns {Item[]} all cheap items
 */
export function getCheapItems(items) {
  if (!isValidItemArray(items)) return undefined;

  return items.filter((item) => item.price <= 2.5);
}

/**
 * @param {Item[]} items
 * @returns {number} the total quantity of all items given
 */
export function countItems(items) {
  if (!isValidItemArray(items)) return undefined;

  return items.reduce((acc, cur) => acc + cur.quantity, 0);
}

/**
 * @param {Item[]} items
 * @returns {number} the cost of purchasing every single item
 */
export function getTotalCost(items) {
  if (!isValidItemArray(items) || items.length === 0) return undefined;

  return items.reduce((acc, cur) => acc + cur.quantity * cur.price, 0);
}

/**
 * @param {Item[]} items
 * @returns {Item} the item with the highest price
 */
export function getMostExpensiveItem(items) {
  if (!isValidItemArray(items) || items.length === 0) return undefined;

  /**
   * @param {Item} item1
   * @param {Item} item2
   * @returns {Item} the item with the higher price
   */
  const moreExpensive = (item1, item2) => {
    if (item1.price >= item2.price) return item1;
    else return item2;
  };

  return items.reduce((acc, cur) => moreExpensive(acc, cur));
}

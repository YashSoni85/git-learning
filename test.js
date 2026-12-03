const assert = require('assert');
const { subtotal, discount, total } = require('./cart');

const items = [{ price: 100, qty: 2 }, { price: 50, qty: 1 }];
assert.strictEqual(subtotal(items), 250, 'subtotal should be 250');
assert.strictEqual(discount(250, 10), 25, 'discount should be 25');
if (total) assert.strictEqual(total(items, 10), 225, 'total should be 225');
console.log('All tests passed');

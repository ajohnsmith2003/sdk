const assert = require('assert');
const { sum } = require('../../src/util');
assert.strictEqual(sum(1, 2), 3);
console.log('smoke ok');

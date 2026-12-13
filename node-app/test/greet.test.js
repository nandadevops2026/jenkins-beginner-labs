// Mocha finds this file, runs each it(...) and reports pass or fail.
const assert = require('node:assert');
const { greet, addTax } = require('../src/greet');

describe('greet', () => {
  it('says hello to the person by name', () => {
    assert.strictEqual(greet('Nanda'), 'Hello, Nanda!');
  });

  it('says hello to a stranger when no name is given', () => {
    assert.strictEqual(greet(''), 'Hello, stranger!');
  });

  it('ignores spaces around the name', () => {
    assert.strictEqual(greet(' Nanda '),'Hello, Nanda!');
  });
});

describe('addTax', () => {
  it('adds 18% tax to 100', () => {
    assert.strictEqual(addTax(100, 18), 118);
  });

  it('refuses a negative price', () => {
    assert.throws(() => addTax(-5, 18));
  });
});

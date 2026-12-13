// The "app": two small functions that the tests check.

function greet(name) {
  if (!name || name.trim() === '') {
    return 'Hello, stranger!';
  }
  return `Hello, ${name.trim()}!`;
}

function addTax(price, ratePercent) {
  if (typeof price !== 'number' || price < 0) {
    throw new Error('price must be a positive number');
  }
  return Math.round(price * (1 + ratePercent / 100) * 100) / 100;
}

module.exports = { greet, addTax };

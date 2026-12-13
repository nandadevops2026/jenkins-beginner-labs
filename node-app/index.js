// Run with: node index.js Nanda
const { greet, addTax } = require('./src/greet');

const name = process.argv[2];
console.log(greet(name));
console.log(`A 100.00 item with 18% tax costs ${addTax(100, 18)}`);

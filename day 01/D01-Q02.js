let price = 250;
let n = 4;
let discount = 10;

let sum = price * n;
let amount = sum * (1 - (discount / 100));

console.log(`price: ${price}`);
console.log(`quantity: ${n}`);
console.log(`discount: ${discount}%`);

console.log(`sum: ${sum}`);
console.log(`amount: ${amount}`);

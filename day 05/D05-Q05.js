const calculateCart = (cart) => {

    const data = {
        subtotal: 0,
        discount: 0,
        total: 0
    }

    for (let item of cart){
        data.subtotal += item.price * item.quantity;
    }

    if (data.subtotal >= 1000){
        data.discount = data.subtotal * 0.1;
    }

    data.total = data.subtotal - data.discount;

    return data;
} 
// ---------------------------------------------------------
const cart1 = [
    { name: "Book", price: 250, quantity: 2 },
    { name: "Pen", price: 20, quantity: 5 },
    { name: "Bag", price: 500, quantity: 1 }
];

const output = calculateCart(cart1);

console.log(cart1);
console.log(`Subtotal: ${output.subtotal}
Discount: ${output.discount}
Total: ${output.total}`);
// ---------------------------------------------------------
const cart2 = [
    { name: "Book", price: 250, quantity: 2 }
];

const output2 = calculateCart(cart2);

console.log(cart2);
console.log(`Subtotal: ${output2.subtotal}
Discount: ${output2.discount}
Total: ${output2.total}`);
// ---------------------------------------------------------
const cart3 = [

];

const output3 = calculateCart(cart3);

console.log(cart3);
console.log(`Subtotal: ${output3.subtotal}
Discount: ${output3.discount}
Total: ${output3.total}`);
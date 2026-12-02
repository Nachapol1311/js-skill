function calculateTotal(price, quantity, discountPercent = 0){
    let total;

    total = (price * quantity) * ((100 - discountPercent) / 100);
    
    return total
}

let t1 = calculateTotal(250, 4, 10);
let t2 = calculateTotal(500, 2, 20);
let t3 = calculateTotal(100, 3);

console.log(`Total 1: ${t1}`);
console.log(`Total 2: ${t2}`);
console.log(`Total 3: ${t3}`);

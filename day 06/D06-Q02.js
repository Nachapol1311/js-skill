const product = {
    name: "Book",
    price: 250,
    quantity: 4,
    calculataTotal(){
        return this.price * this.quantity;
    }
}

console.log(`Product: ${product.name}`);
console.log(`Total: ${product.calculataTotal()}`);

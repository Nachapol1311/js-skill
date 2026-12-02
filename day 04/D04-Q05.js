function isPrime(number) {
    let i;
    let p = true;

    if (number <= 1){
        p = false;
    }

    for (i=2; i<=(number**0.5); i++){
        if (number % i === 0){
            p = false;
            break
        }
    }

    return p;
}

let n1 = 2;
let n2 = 7;
let n3 = 10;
let n4 = 17;
let n5 = 1;

console.log(`${n1}: ${isPrime(n1)}`);
console.log(`${n2}: ${isPrime(n2)}`);
console.log(`${n3}: ${isPrime(n3)}`);
console.log(`${n4}: ${isPrime(n4)}`);
console.log(`${n5}: ${isPrime(n5)}`);

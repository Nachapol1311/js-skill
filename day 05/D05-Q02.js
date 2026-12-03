const numbers = [45, 12, 89, 23, 67, 5, 91];

let max = numbers[0];
let min = numbers[0];

for (n of numbers){

    if (n > max){
        max = n;
    }

    if (n < min){
        min  = n;
    }
}

console.log(`Max: ${max}`);
console.log(`Min: ${min}`);

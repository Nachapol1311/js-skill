let n = 20;
let i = 1;

let count_odd = 0;
let count_even = 0;

for (i; i<=n; i++){
    
    if (i % 2 === 0){
        count_even ++;
    }
    else if (i % 2 !== 0){
        count_odd ++;
    }

}

console.log(`Even Count: ${count_even}`);
console.log(`Odd Count: ${count_odd}`);

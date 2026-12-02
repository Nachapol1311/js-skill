function checkEvenOdd(n){
    if (n % 2 === 0){
        // console.log(`${n}: Even`);
        return 'Even';
    }
    else{
        // console.log(`${n}: Odd`);
        return 'Odd';
        
    }
}

let n1 = 7;
let n2 = 12;
let n3 = 25;

console.log(`${n1}: ${checkEvenOdd(n1)}`);
console.log(`${n2}: ${checkEvenOdd(n2)}`);
console.log(`${n3}: ${checkEvenOdd(n3)}`);

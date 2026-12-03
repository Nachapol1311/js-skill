const scores = [75, 80, 90, 65, 85];
let sum = 0;

for(let n of scores){
    sum += n;
}

let avg  = sum / scores.length;


console.log(`Sum: ${sum}`);
console.log(`Average: ${avg}`);

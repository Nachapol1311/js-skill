let salary = 25000;
let bonus = 0.15;
let t = 0.05;

let income = salary * (1 + bonus);
console.log(`Income: ${income}`);

let tax = income * t;
console.log(`Tax: ${tax}`);

let sum_salary = income - tax;
console.log(`sum salary: ${sum_salary}`);

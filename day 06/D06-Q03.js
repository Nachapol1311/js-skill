const employee = {
    name: "Alice",
    salary: 30000,
    address: {
        province: "Bangkok",
        country: "Thailand"
    }
}

const {name, salary, address: {province, country}} = employee;

console.log(`Name: ${name}`);
console.log(`Salary: ${salary}`);
console.log(`Province: ${province}`);
console.log(`Country: ${country}`);

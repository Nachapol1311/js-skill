const students = ["Jhon", "Alice", "Bob"];

students.push("David");
// console.log(students);

students.unshift("Emma");
// console.log(students);

students.pop();
// console.log(students);

// let char = students.join(", ");
// console.log(char);

let mem = "Alice";
const found = students.includes(mem);


console.log(`Students: ${students.join(", ")}`);
console.log(`${mem} Found: ${found}`);
console.log(`Total Students: ${students.length}`);

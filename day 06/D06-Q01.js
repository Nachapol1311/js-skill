const student = {
    name: "John",
    age: 20,
    score: 85
}

student["grade"] = "A";
student["score"] = 90;

for (const [k, v] of Object.entries(student)){
    console.log(`${k}: ${v}`);
}


const analyzeStudents = (students) => {
    const result = {
        average: 0,
        pass: 0,
        topStudent: students[0].name
    }

    let max = students[0].score;
    let sum = 0;

    for (const v of students){

        sum += v.score;

        if (v.score >= 50){
            result.pass++;
        }
  
        if (v.score > max){
            max = v.score
            result.topStudent = v.name;
        }
    }

    result.average = sum / students.length;

    return result
}

const students = [
    { name: "John", score: 85 },
    { name: "Alice", score: 92 },
    { name: "Bob", score: 45 },
    { name: "Emma", score: 78 }
];

const result = analyzeStudents(students); 

// console.log(result);

console.log(`Average: ${result.average}`);
console.log(`Pass: ${result.pass}`);
console.log(`Top Student: ${result.topStudent}`);

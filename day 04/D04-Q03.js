function calculateGrade(score){
    if (score < 0 || score > 100){
        return 'Invalid Score';
    }

    if (score <= 100 && score >= 80){
        return 'A';
    }
    else if (score < 80 && score >= 70){
        return 'B';
    }
    else if (score < 70 && score >= 60){
        return 'C';
    }
    else if (score < 60 && score >= 50){
        return 'D';
    }
    else if (score < 50 && score >= 0){
        return 'F';
    }
}

let s1 = 85;
let s2 = 72;
let s3 = 49;
let s4 = 110;

console.log(`Score ${s1}: ${calculateGrade(s1)}`);
console.log(`Score ${s2}: ${calculateGrade(s2)}`);
console.log(`Score ${s3}: ${calculateGrade(s3)}`);
console.log(`Score ${s4}: ${calculateGrade(s4)}`);

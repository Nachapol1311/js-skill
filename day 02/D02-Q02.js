let score = 76;
let grade;

if (score < 0 || score > 100){
    console.log('INvalid Score');    
}
else{

    if (score >= 0 && score < 50){
        grade = 'F';
    }
    else if (score >= 50 && score < 60){
        grade = 'D';
    }
    else if (score >= 60 && score < 70){
        grade = 'C';
    }
    else if (score >= 70 && score < 80){
        grade = 'B';
    }
    else{
        grade = 'A';
    }

    console.log(`Score: ${score}`);
    console.log(`Grade: ${grade}`);
}



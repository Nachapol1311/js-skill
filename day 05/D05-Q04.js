const analyzeScores = (scores) => {

    const data = {
        pass: 0,
        fail: 0,
        max: scores[0],
        min: scores[0]
    }

    for (let s of scores){

        if (s >= 50){
            data.pass++
        }
        else {
            data.fail++
        }
        
        if (s > data.max){
            data.max = s;
        }
        if (s < data.min){
            data.min = s;
        }
    }

    return data;
    
}

const scores = [85, 42, 73, 90, 35, 60, 48];
const output = analyzeScores(scores);

console.log(`Pass: ${output.pass}`);
console.log(`Fail: ${output.fail}`);
console.log(`Highest: ${output.max}`);
console.log(`Lowest: ${output.min}`);

let r = 5;
// let char = '*';

// for (let i = 1; i<=r; i++){
//     console.log(char);

//     char += '*';
// }

for (let i = 1; i<=r; i++){

    let char = '';

    for (let j = 1; j<=i; j++){
           char += '*';
    }

    console.log(char);
    
}

console.log('--------------------------');


for (let i = r; i>=1; i--){

    let chars = '';

    for (let j = 1; j<=i; j++){
           chars += '*';
    }

    console.log(chars);
    
}
let unit = 250;
let units = unit;
let sum;

if (unit < 0){
    console.log('Invalid Units');
}
else {

    if (unit <= 100){
        sum = units * 3;
    }
    else if (unit <= 200){

        units -= 100;
        sum = (100 * 3) + (units * 4);
    }
    else {

        units -= 200;
        sum = (100 * 3) + (100 * 4) + (units * 5)
    }

    console.log(`Unit: ${unit}`);
    console.log(`Electricity Bill:: ${sum}`);
}
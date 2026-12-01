let balance = 1000;
let withdraw = 300;

console.log(`Balance: ${balance}`);

// while (balance >= withdraw){

//     balance -= withdraw;

//     console.log(`Withdraw: ${withdraw}`);
//     console.log(`Balance: ${balance}`);
// }

do {
    // ตรวจสอบว่าเงินเพียงพอหรือไม่
    // ถ้าเพียงพอ ให้ถอนเงินและแสดงยอดคงเหลือ
    // ถ้าไม่เพียงพอ ให้หยุดถอน
    if ((balance >= withdraw) && (withdraw > 0)){

        balance -= withdraw;

        console.log(`Withdraw: ${withdraw}`);
        console.log(`Balance: ${balance}`);
    }
    else {
        break;
    }
} while (balance >= withdraw/* เงื่อนไขที่เหมาะสม */);

console.log('Insufficient Balance');
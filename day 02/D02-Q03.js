let total = 3500;
let discount;

if (total < 0){
    console.log('Invalid');
}
else {
    if (total >= 5000){
        discount = total * 0.2;
    }
    else if (total >= 3000){
        discount = total * 0.15;
    }
    else if (total >= 1000){
        discount = total * 0.1;
    }
    else {
        discount = 0;
    }

    console.log(`Total: ${total}`);
    console.log(`Discount: ${discount}`);
    console.log(`Net Price: ${total - discount}`);
    
}

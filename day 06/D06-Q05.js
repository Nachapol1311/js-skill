const bankAccount = {
    owner: "John",
    balance: 1000,

    deposit(amount) {

        if (amount <= 0){
            console.log("Invalid amount");
        }
        else{
            this.balance += amount;
            
            console.log(`Deposit: ${amount}`);
            console.log(`Balance: ${this.balance}`);            
        }
    },

    withdraw(amount){

        if (amount <= 0){
            console.log("Invalid amount");
        }
        else{
            if (this.balance >= amount){
                this.balance -= amount;

                console.log(`Withdraw: ${amount}`);
                console.log(`Balance: ${this.balance}`);
            }
            else {
                console.log("Insufficient Balance");
            
            }           
        }
    },

    getBalance(){
        return this.balance;
    }
}

bankAccount.deposit(500);
bankAccount.withdraw(300);
bankAccount.withdraw(2000);
console.log(`Final Balance: ${bankAccount.getBalance()}`);
 
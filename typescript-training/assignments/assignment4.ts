//Storing all bank transactions using an array
//Positive values = Credit
//Negative values = Debit

let transactions : number[] = [50000,-2000,3000,-15000,-200,-300,4000,-3000];

let creditCount     = 0; //variable to count total credit transactions
let debitCount      = 0; //variable to count total debit transactions
let totalCredit     = 0; //variable to store total credited amount
let totalDebit      = 0; //variable to store total debited amount
let suspiciousCount = 0; //variable to count suspicious transactions

for (let amount of transactions){

    //check if transaction is a credit
    if(amount > 0) {
        creditCount++;
        totalCredit += amount;
        
        //check for suspicious credit transactions
        if(amount > 10000) {
            console.log("Suspicious Credit  Transaction with Amount:",amount);

                suspiciousCount++;
        }
    }
    else {
        debitCount++;
        totalDebit -= amount; // to positive
        
        //check for suspicious credit transactions
        if(amount < -10000) {
            console.log("Suspicious Debit  Transaction with Amount:",amount);

                suspiciousCount++;
        }
    }
}

// Calculate remaining balance in account
let remainingBalance = totalCredit - totalDebit;

// Display all results
console.log("Total Credit Transactions:", creditCount);

console.log("Total Debit Transactions:", debitCount);

console.log("Total Amount Credited:", totalCredit);

console.log("Total Amount Debited:", totalDebit);

console.log("Remaining Balance:", remainingBalance);

console.log(
    "Total Suspicious Transactions:",
    suspiciousCount
);
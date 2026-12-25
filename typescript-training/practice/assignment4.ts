let transactions :number []= [50000,-2000,3000,-15000,-200,-300,4000,-3000];


let creditCount = 0;
let debitCount = 0;
let totalCredit = 0;
let totalDebit = 0;
let suspiciousCount = 0;

for (let amount of transactions){
    //check if credit transactions
    if (amount > 0){
        creditCount++;
       totalCredit += amount;
       //check for suspicious credit transactions
        if(amount > 10000){
          console.log("Suspicious credit Transaction with Amount:",amount);
        suspiciousCount++;

        }
    }
    else {
        debitCount++;
        totalDebit -= amount;
        //check for suspicious debit transactions
        if(amount < -10000){
            console.log("Suspicious debit  Transaction with Amount:", amount);
            suspiciousCount++;
        }
    }

}

//calculate remaining balance in amount
let remainingAmount = totalCredit - totalDebit;

//display all results
console.log("Total Credit Transactions :",creditCount);
console.log("Total Debit Transactions :",debitCount);
console.log("Total Amount Credited:", totalCredit);
console.log("Total Amount Debited: ",totalDebit);
console.log("Total Number of Suspicious Transactions:",suspiciousCount);




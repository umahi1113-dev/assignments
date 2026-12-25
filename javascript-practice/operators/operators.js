//Syntax to store the data in JavaScript 
//Syntax : Declaration Variable = Data ;


//Operators : Operators are all about a set of special characters used in a JavaScript program to perform different types of operations. 

//Based on the nature of the operation that we are going to perform, we can divide these operators into five different categories. 

// 1. Arithmetic operators => Special characters used in mathematical operations 
// 2. Assignment operators => Special characters used to assign a value to the variable 
// 3. Comparison operators => Special characters used to compare two different values 
// 4. Logical operators => Special characters used to build logic by combining more than one condition together 
// 5. Ternary operator => The ternary operator is a special character used to perform a conditional operation. It's a shorthand for an if-else conditional statement. 


//Arithmetic operators:
//+
//-
//*
///
//%
//++
//--

let a = 20;
let b = 30;
//let c = a*b;
console.log(a++);
console.log(a);
console.log(b--);
console.log(b);

//Assignment operators:

//=
//+=
//-=
//*=
///=
//%=

let i = 10;
console.log(i);

 i += 10;
console.log(i);
 i -=5;
 console.log(i);
 i *= 40;
 console.log(i);
 i /= 10;
 console.log(i);
 i%=10;
 console.log(i);

 //comparison operators

 //==
 //===
 //>
 //<
 //>=
 //<=
 //!=
 //!==
 
//object
 let empData ={
    "id" : 1234,
    "name" :"teu ",
    "visa" : false

 }
 console.log(empData.id);
 console.log(empData);




 let firstName = "Sarath";
let lastName = 'Yadav';

console.log(firstName);
console.log(typeof firstName);
console.log(lastName);
console.log(typeof lastName);

//Backticks will be used to store the dynamic string. 

//normal string concatenation
console.log("Employee first name is " + firstName + ", and last name is " + lastName);

//dynamic string using backticks
console.log(`Employee first name is ${firstName}, and last name is ${lastName}`);
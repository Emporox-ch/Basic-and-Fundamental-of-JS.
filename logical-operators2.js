// const firstName = "";
// const lastName = "Chapagain";

// console.log(firstName || lastName);
/*

Thruthy -
Falsy valuee :- null,0,"",undefined
*/

// const firstName = null;
// const lastName = undefined;

// console.log(firstName || lastName);
// in this case if both are false in OR operator ( || ) then it print the last false value.

// let a = 12;
// let b;
// console.log(a+(b || 0));

// AND operator
const firstName = "Amrit";
const lastName = "Chapagain";

 const fullName = firstName && lastName && "Hello"; // short circuting

 console.log(`Name:- ${fullName}`)

 // we only use or operator for short circuting


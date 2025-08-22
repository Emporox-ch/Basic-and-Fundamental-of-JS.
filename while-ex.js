/**
 * user enters a number, if the number is greater than 50 then ask the user to enter again
 */

let readLineSync = require("readline-sync");
let inputNumber = readLineSync.question("Enter the number:- ");

while(inputNumber >= 50){
    inputNumber = readLineSync.question("Enter the number below 50:-");
}
console.log("Number accepted");
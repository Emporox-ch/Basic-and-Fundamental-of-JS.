const readLineSync = require("readline-sync");
const firstString = readLineSync.question("Enter First String? ");
const secondString = readLineSync.question("Enter Second String? ");
const thirdString = readLineSync.question("Enter Third String? ");

if( firstString.length > secondString.length && firstString.length > thirdString.length){
    console.log(`${firstString} is the largest string`);
}
else if(secondString.length > firstString.length && secondString > thirdString.length){
    console.log(`${secondString} is the largest one`);
}
else{
    console.log(`${thirdString} is the largest`);
}
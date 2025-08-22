const readLineSync = require("readline-sync");


const userName = readLineSync.question("May I know Your Name? ");
console.log(`Welcome ${userName}`);

const userAge = readLineSync.question("Whats your age? ");
console.log(`So you are ${userAge} years old.`)


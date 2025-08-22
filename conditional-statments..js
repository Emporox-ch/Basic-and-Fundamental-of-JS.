// if(false){
//     console.log("Hello i am from gfg");
// }

// const isLoggedin = true;
// const userName = "Amrit Chapagain";
// if (isLoggedin) {
//     console.log(`Hello ${userName} welcome to the final Showdown`);
// }

const readLineSync = require("readline-sync");

// const userAge = readLineSync.question("How old are you?")

// const userName = "Sagar Bhattarai";
// const userAge = 19;
// if (userAge < 18) {
//     console.log(`Sorry ${userName} you are just ${userAge}.
// You are not eligible to join it.`)
// }
// else
//     console.log(`Welcome ${userName}`);

// const number = Number(readLineSync.question("Enter any Number? "));
// const reminderAfterDivideByThree = number % 3;
// const reminderAfterDivideByFive = number % 5;

// if (reminderAfterDivideByThree === 0){
//     console.log(`${number} is divisable by 3.`)
// }
// else if(reminderAfterDivideByFive === 0){
//     console.log(`${number} is divisable by 5.`)
// }
// else{
//     console.log(`${number} is neither divisable by 5 nor 3.`)
// }

const number = Number(readLineSync.question("Enter any Number? "));
const reminderAfterDivideByThree = number % 3;
const reminderAfterDivideByFive = number % 5;

if (reminderAfterDivideByThree === 0 && reminderAfterDivideByFive === 0){
    console.log(`${number} is divisable by 3 and 5.`)
}
else if (reminderAfterDivideByThree === 0 || reminderAfterDivideByFive === 0){
    console.log(`${number} is either divisable by 5 or 3.`)
}
else{
     console.log(`${number} is neither divisable by 5 or 3.`)
}

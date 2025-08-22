const readLineSync = require("readline-sync");
const number = Number(readLineSync.question(" Enter a number :- "));

const result = number % 2;
if(result === 0){
    console.log(`${number} is even.`);
    if(number%4 === 0){
        console.log(`${number} is divisible by 4`)
    }else{
        console.log(`${number} isn't divisable by 4`)
    }
} 
else{
    console.log(`${number} is odd.`);
}
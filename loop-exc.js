// const symbol = "* ";
// for(let i=5; i>=1;i--){
    
//         console.log(symbol.repeat(i));
        
//     // console.log("\n")
// }

// const fullName = "Ram Charan";
// const stringLength = fullName.length;
// for(let i = 0; i< stringLength;i++){
//     console.log(fullName[i])
// }
// Ram Charan
// Ram Chara
// Ram Char

// let fullName ="Ram raj upadhaya";
// let count = 0;
// for (let i = 0; i < fullName.length; i++) {
//     count ++;
    
// }
// console.log(count);

/* Given the range of value from 1 to 124, find all the even numbers in it*/
// let reminder;
// for (i =1;i<=124;i++){
//     reminder = i%2;
//     if(reminder === 0){
//         console.log(`Even number ${i}`);
//     }else{
//         console.log(`${i} is an odd number`);
//     }
// }

/* wap for checking where there are vowels in the string or not */

const inputString= "Amrit Chapagain";
const vowels = "aeiou";

for(let i =0; i<inputString.length;i++){
    if(vowels.includes(inputString[i])){
        console.log(`${inputString[i]} is a vowel.`);
    }else{
        console.log(`${inputString[i]} isn't a vowel.`)
    }
}
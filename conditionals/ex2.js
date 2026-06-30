// reverse a string 
// ======================================================================

// const str = "hello"
// const reversed = str.split("").reverse().join("")
// console.log(reversed
// );
//  ==========================================================================

// reverse words in a sentence
// =======================================================


// check palindrome
// =================================

// count vowels in a string
// ===========================================


// count consonents
// =====================================

// count character occurances
// 


// remove duplicate characters
// 

// find first non repeated character

// check anagram

// find longest word in a sequence

























// console.log(typeof (null));

// console.log(true == true);

// console.log(NaN == NaN);

// console.log([] == []);


// let data = ['hema', 'dasari', 'renuka', 'jaya', 'a', 'b', 'c', 2, 3, 4, 5, '%', '&', '*']
// console.log(data);

// for (let i = 0; i > data.length; i++) {
//     console.log(i);
// }

// let data = [
//     'hema',
//     'dasari',
//     'renuka',
//     'jaya',
//     'a',
//     'b',
//     'c',
//     'd',
//     1,
//     2,
//     3,
//     4,
//     5,
//     '%',
//     '&',
//     '*'
// ];

// let strings = [];
// let numbers = [];
// let symbols = [];

// for (let i = 0; i < data.length; i++) {

//     if (typeof data[i] === "number") {

//         numbers.push(data[i]);

//     } else if (typeof data[i] === "str") {

//         strings.push(data[i]);

//     } else {

//         symbols.push(data[i]);

//     }
// }
// console.log("Strings:", strings);
// console.log("Numbers:", numbers);
// console.log("Symbols:", symbols);

// import sqrt from math
// function is_prime(n) {
//     if (n <= 1) {
//         return falsealse
//     }
//     for (let i = 2; i <= Math.sqrt(n); i++) {
//         if (n % 2 == 0) {
//             return false
//         }


//     }
//     return true
// }
// n = Number(prompt("enter ur number:"))
// console.log(is_prime(n));

let n1 = 6
let n2 = 78
let count = 0
for (let num = n1; num <= n2; num++) {
    prime = true
    if (num <= 1) {
        prime = false
    }
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % 2 === 0) {
            prime = false
            break

        }

    }

    if (prime) {
        count++
        // console.log(count);
    }
}
console.log(count);

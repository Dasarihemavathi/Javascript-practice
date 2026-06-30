// // // let num = Number(prompt("enter any number:"))
// // // if (num > 0) {
// // //     console.log("given number is positive");
// // // }
// // // else if (num < 0) {
// // //     console.log("given number is negative");
// // // }
// // // else if (num == 0) {
// // //     console.log("given number is zero");
// // // }
// // // else {
// // //     console.log(`${num} is not valid `);
// // // }
// // // -----------------------------------------------------------
// // // let user = prompt("enter your gender").toString()
// // // if (user == "male") {
// // //     console.log(user);
// // // }
// // // else if (user == "female") {
// // //     console.log(user);
// // // }
// // // else {
// // //     console.log(`${user} not valid`);
// // // }
// // // ---------------------------------------------------------------
// // // let marks = Number(prompt("enter your marks : "))
// // // if (marks > 85) {
// // //     console.log("student passed in distiction");
// // // }
// // // else if (marks > 50 & marks < 85) {
// // //     console.log("student passed in first class");
// // // }
// // // else if (marks < 50 & marks > 35) {
// // //     console.log("student is just passed");
// // // }

// // // else if (marks < 35 & marks > 0) {
// // //     console.log("student failed");

// // // }
// // // else {
// // //     console.log("you have entered invalid marks");
// // // }
// // // --------------------------------------------

// // // let age = Number(prompt("enter you age here:"))
// // // if (age >= 18 & age <= 120) {
// // //     console.log("eligible for vote");
// // // }
// // // else if (age > 120) {
// // //     console.log("not eligible for voting ...too aged");
// // // }
// // // else if (age < 0) {
// // //     console.log("you have not borned yet");
// // // }
// // // else {
// // //     console.log("not eligible ");
// // // }
// // // ---------------------------------------------------

// // // let balance=Number(prompt("enter your balance :"))
// // // let withdraw=Number(prompt("enter your withdrwal balance here:"))
// // // let deposit=Number(prompt("enter your deposited balance here:"))
// // // if (balance){
// // //     console.log(`user balance is ${balance}`);
// // // }
// // // else if ()


// // // if (day == 1) {
// // //     console.log("monday");
// // // }
// // // else if (day == 2) {
// // //     console.log("tuesday");
// // // }
// // // else if (day == 3) {
// // //     console.log("wednesday");
// // // }
// // // else if (day == 4) {
// // //     console.log("thursday");
// // // }
// // // else if (day == 5) {
// // //     console.log("friday");
// // // }
// // // else if (day == 6) {
// // //     console.log("saturday");
// // // }
// // // else if (day == 7) {
// // //     console.log("sunday");
// // // }
// // // else {
// // //     alert("please enter valid input")
// // // }

// // let date = new Date;
// // // let day = date.getDay()
// // let day = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']
// // let d = () => {
// //     console.log(days[day - 1]);
// // }
// // if (day === 1) {
// //     d()
// // }
// // else if (day === 2) {
// //     d()
// // }
// // else if (day === 3) {
// //     d()
// // }
// // else if (day === 4) {
// //     d()
// // }
// // else if (day === 5) {
// //     d()
// // }
// // else if (day === 6) {
// //     d()
// // }
// // else{
// //     alert("please provide valid input ")
// // 


// let fruits = ['appple', 'banana', 'grapes', 'orange', 'pinapple', 'gua']
// for (let i = 0; fruits.length; i++) {
//     if (i == 2) {
//         console.log(fruits[i].split("").reverse().join("").upperCase());

//     }
// }


// for (let i = 0; i < fruits.length; i++) {
//     console.log(i);
//     if (i % 2 === 0) {
//         console.log(
//             fruits[i]
//                 .split("")
//                 .reverse()
//                 .join("")
//                 .toUpperCase()
//         );
//     }
// }
// let f = ['apple', 'banana', 'grapes', 'orange', 'pineapple', 'gua'];
// for (let i = 0; i > f.length; i++) {
//     if (i % 2 !== 0) {
//         arr1 = ""
//         for (let i = 0; i > f.length; i++) {
//             if (i % 2 === 0) {
//                 arr1.push(f[i].toUpperCase())
//             }
//             else {
//                 arr1.push(f[i])
//             }
//             for (let i = 0; i > f.length; i++) {
//                 if (i % 2 !== 0) {
//                     arr1.push(f[i].toUpperCase())

//                 }
//                 else {
//                     arr1.push(f[i])
//                 }
//             }

//         }

//     }
// }
// console.log(arr1);
// ==========================
// let f = ['apple', 'banana', 'grapes', 'orange', 'pineapple', 'gua'];

// let arr1 = [];

// for (let i = 0; i < f.length; i++) {

//     if (i % 2 !== 0) {
//         arr1.push(f[i].toUpperCase());
//     } else {
//         arr1.push(f[i]);
//     }

// }

// console.log(arr1);



// regularly asked interview question of any company especially amiti software


// let data = ['hema', 'dasari', 'renuka', 'jaya', a, b, c, d, 1, 2, 3, 4, 5, '%', '&', '*']
// console.log(data);

// for (let i = 0; i < data.length; i++) {
//     console.log(i);
// }
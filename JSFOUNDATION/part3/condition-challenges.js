// Checking idf a number is greater than another number

let num1 = 20;
let num2 = 30;

if (num1 > num2) {
  console.log(`${num1} is greater`);
} else {
  console.log(`${num2} is greater`);
}

//check of the variable is number or arrary
let score = 44;
let arr = [34, 23];

if (typeof score === "number" && typeof arr === "object") {
  console.log(`${score} is a number also ${arr} is an array`);
}

//check if boolen is true or fasle
let isLoggedIn = false;
if (isLoggedIn) {
  console.log("Yes the user is logged in");
} else {
  console.log("No the user is not logged in");
}

//chekc if the array is empty or not
const array1 = [1];
if (array1.length === 0) {
  console.log("Yes the array is empty");
} else {
  console.log(`No the array is not empty, it had data of ${array1}`);
}

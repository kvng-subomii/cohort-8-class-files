//Section A: Data Types Practice
//1

let name = "Oleghe Godwin";
let age = 22;
let student_status = true;
console.log(typeof(name));
console.log(typeof(age));
console.log(typeof(student_status));

//2 
let shoppingList = ["Frying Pan", "WholeSale Eggs", "Vegetable Oil", "Onions"];
console.log(shoppingList);
console.log(typeof(shoppingList));

//I noticed that when shoppingList is logged using type of, the data type shows as object instead of array

//Section B: Arithmetic Operators
//3

const num1 = 20;
const num2 = 5;
let sum = num1 + num2;
let difference = num1 - num2;
let product = num1 * num2;
let quotient = num1 / num2

console.log(sum, difference, product, quotient);

//4 
let first = 17;
let second = 5;
let mod = first % second;
console.log(mod);

//5 
let price = 1500;
let discount = 200;
let finalPrice = price - discount;
console.log(finalPrice);

//6

let a = 10;
let b = "10";
console.log(a == b);
console.log(a === b);
// a == b and a === b differs because; === is used to strictly compare two values while == lightly compares them and is not strict.
//in the example above a == b shows true as == lightly compares the two. they both have the value 10.
//However for a === b, === strictly compares them; the values and even the data types. That's why the boolean shows false. 10 is integer and "10" is a string

//7

let score = 75;
total = score >= 50;
console.log(total);

//8
let hasTicket = true;
let hasID = false;
console.log(hasTicket && hasID);

//9
console.log(hasTicket || hasID);

//10
let password = "1234";
let correctPassword = "1234";
console.log(password === correctPassword);


const arr = [1, "Esther", true, [1, 2, 3]]

let students = ["sara", "Godwin", "Samad", "Mohh"]
//console.log(students[0])
//console.log(students.length)
students[2] = "Effiong"
//console.log(students)

//changing an item in an array
students.push("Mohh") 
//adds items to the end of the array
//console.log(students)

students.unshift("Uzoma") 
//adds items to the beginning of the array
//console.log(students)

//removing elements
students.pop() //removes the last item in the array
//console.log(students)
students.shift()
//console.log(students)

//includes, indexof
//console.log(students.includes("Mohh"))
//console.log(students.indexOf("Mohh"))

//reverse, sort, slice, splice
//reverse method flips the array in the opposite direction
students.reverse()
//console.log("this is reverse" , students)
students.sort()
//console.log("this is sorted" , students)
//console.log("this is slice" , students.slice(1, 3)) //returns a new array with the sliced elements
//slice takes in two parameters, the beginning (the start index) and the end index. 
// the first index is inclusive and the end index is exclusive of the extracted array
//console.log("this is splice" , students.splice(1, 2, "ade", "esther")) //adds items, removes items and replaces items in an array
// for splice, the first parameter is the start index and the second parameter is how many items to remove
//The third parameter is what you want to add
//console.log("this is the array", students)

//higher order array methods
// map, filter, reduce, forEach, find, findIndex, some, every

//higher order array methods are methods that accept functions as a parameter or arguement - callback functions (carries out operations)

//map method
const numbers = [1, 2, 3, 4, 5]

//map creates a new array by transforming each of the syntax in the array
const doubledNumbers = numbers.map((num) => num * 2)
//console.log(doubledNumbers)
//or alternatively
// const double = numbers.map((num){
//          return num * 2                  
//})


const marketList = ["rice", "beans", "garri", "yam", "plantain"]
const addedPrefix = marketList.map((item) => "I will buy: " + item)
//console.log(addedPrefix)

//filter methods - return elements that matches a condition
const evenNumber = numbers.filter((num) => num % 2 === 0)
//console.log(evenNumber)

const complexion = ["dark", "fair", "medium", "dark", "fair"]
const darkComplexion = complexion.filter((item) => item === "dark")
//console.log(darkComplexion)

//find method - will return the first value matching a condition
//returns undefined if there is no value that matches the condition
const findFirstDark = complexion.find((item) => item === "dark")
console.log(findFirstDark)

//findIndex - returns the index of a value that first matches the condition
//returns -1 if there is no value that matches the condition

const findIndexofDark = complexion.findIndex((item) => item === "dark")
console.log(findIndexofDark)

//reduce - loops through an array and combines all the elements in the array to a final value
const nums = [700, 300, 500, 1000, 2000]
const sum = nums.reduce((accumulator, currentvalue) => accumulator + currentvalue, 0)
console.log(sum)

const multiply = nums.reduce((acc, curr) => acc * curr, 1)
console.log(multiply)
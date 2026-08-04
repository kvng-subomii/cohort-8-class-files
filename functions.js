// how to declare/create a function
//functions without parameters
function greeting(){
    //console.log("Hello World!")
}

greeting()

//functions with parameters
function welcome(name){
    //console.log(`Welcome to class Mr/Mrs ${name}`)
}

welcome("Ade")


//add
function add(){
    let x;
    let y;
    return x + y;
}

//add
function add(){
    let x;
    let y;
    return x + y;
}

function add(){
    let x = 4;
    let y = 6;
    //console.log("the addition of x and y")
    return x + y;
}

//console.log(add())

function addition(x, y){
    return x + y
}
//console.log(addition(9, 10))

function ageCheck(age){
    if (ageCheck >= 18){
        return "please GET OUT ... You are underaged"
    }else{
        return "Buy one bottle for me egbon!!"
    }
}

let estherAge = ageCheck(30)
//console.log(estherAge)

//classwork 4
function baloonGame (number){
    if (number === 4){
        return "You won!! collect your baloon"
    }else{
        return "Try again later you lost"
    }
}

let myGuess = baloonGame(4)
//console.log(myGuess)

let wrong = baloonGame(19)
//console.log(wrong)

//scope
//global scope
let score;

function gradingsystem(){
    if (score >= 50){
        return "Passed"
    }else{
        return "Failed!!"
    }
}

function deliveryfee(){
    let fee = 5000  //local scope
    return fee
}

//classwork 2

function gradeScorer(score){
    if (score >= 70 && score <= 100){
        return "A"
    }else if (score >=50 && score<= 69){
        return "B"
    }else if (score >=0 && score <= 49){
        return "F"
    }
}
let myScore = gradeScorer(80)
//console.log(myScore)

//ARROW FUNCTIONS
const minus = (num) =>{
    return num - 50
}
let result = minus(75)
//string methods
//all string methods will return a new string. They never change the original

// .length is a property (not a method) that tells you how many characters are in a string

//first method - .toUpperCase() and .toLowerCase()

const herName = "EsTheR";

console.log(herName.toLowerCase());
console.log(herName.toUpperCase());

function lowerMe (value){
    return value.toLowerCase()
}
console.log(lowerMe(herName))

//trim(), trimStart() and trimEnd()
// 

const trimExample = " Hello World! ";
console.log(trimExample.trim());
console.log(trimExample.trimStart())
console.log(trimExample.trimEnd())

//.startswith(), .endswith()
let filename = "report_fina_2024.pdf"

console.log(filename.startsWith("report"));
console.log(filename.startsWith("draft"));
console.log(filename.endsWith(".pdf"));
console.log(filename.endsWith(".docx"));

//.slice(), .substring()
//both slice and substring cut out a piece of a string. You tell them where to start and where to stop. The character at the stop position is NOT included

const extractExample = "Esther"
console.log(extractExample.slice(0, 3))
console.log(extractExample.slice(3))
console.log(extractExample.slice(-3))
console.log(extractExample.substring(0, 3))
console.log(extractExample.substring(3))
console.log(extractExample.substring(-3)) // "Esther" negative index is treated as 0 for substring

//.replace(), .replaceAll()
//replace swaps out text and changes the first occurence of the word while .re[laceAll replace all occurence of that text
const stringText = "Uzoma is a fine girl, Uzoma is so smart and cute and Uzoma is a software developer"
console.log(stringText.replace("Uzoma", "She"))
console.log(stringText.replaceAll("Uzoma", "She"))
let splittedText = stringText.split(",")
//split method works on strings and splits based on parameters given to it and returns an array
console.log(splittedText[1].replaceAll("Uzoma", "She"))

//reverse method
let palindrome = "madam"
let reversed = palindrome.split("").reverse().join("") //"" means empty string while .split(" ") means split into words and .join is used to concatenate strings
console.log(reversed)

function wordChecker(word) {
    return word === word.split("").reverse().join("") ? "Yes it is a palindrome" : "No it is not a palindrome"
}

console.log(wordChecker("tundeednut"))

//tenary operator takes in a condition and takes only true or false. the first part is the true part and the second part is the false part. for example:
//"Yes it is a palindrome" : "No it is not a palindrome"
// ? seperates the condition from the result
// READ MORE ON TENARY OPERATORS

// There is an assignment on the portal

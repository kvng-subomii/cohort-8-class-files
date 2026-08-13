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
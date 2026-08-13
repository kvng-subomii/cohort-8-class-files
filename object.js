//An object is a collection of related data stored as key-value pairs.
const obj = {
    name: "Oleghe Godwin",
    gender: "male",
    age: "22",
    complexion: "dark",
}

//working with object properties
//We can add new properties, update existing ones, delete a property
let phone = {
    brand: "Samsung",
    model:"Galaxy S22",
    price: 350000,
};

//add a new property
phone.color = "Black";
console.log(phone);

let student = {
    name: "Godwin",
    regNo: "C8/001",
    course: "JavaScript",
    year: 2024,
    friends: ["John", "Jane", "Doe"],
};
console.log(student);
student.gender = "Male"
console.log(student)

//update
student.course = "Node.js"
console.log(student)

//delete a property
delete student.year 
console.log(student)

//Object Destructuring - a shortcut for pulling out values from an object and storing them in seperate variables
//Instead of writing object.key many times, you extract them in one line

let employee = {
    name: "Tunde Balogun",
    role: "Frontend Developer",
    Salary: 450000,
    city: "Lagos",
}

//without destructuring
let name1 = employee.name
let role1 = employee.role

//with destructuring
const {name, role, Salary, city} = employee;

//to rename keys
const {name:userName, role:jobDescription} = employee;


//spread operator (...)
let DNA = {
    gender: "XY",
    complextion: "Dark"
}

let offspring = {
    ...DNA,
    name: "Ogbu",
    age: 30
}
console.log(offspring);

//iterating over objects - looping through an object
//object.keys(object name) returns all the keys in an object
console.log(Object.keys(offspring))
console.log(Object.values(offspring))
console.log(Object.entries(offspring))

//the result above returns a list so we can the index.
//we cant index an object so the way we loop through an object is not the same


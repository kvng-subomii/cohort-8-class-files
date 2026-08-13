/**
 * An error is what happens when JavaScript cannot run your code, something happening outside the ordinary or going the way it's not supposed to go.

Common Types of Errors
1. Syntax Error ---> You made a typo or forgot something like a bracket
2. Reference Error ---> You used a variable that does not exist
3. Type Error ---> You used a value in the wrong way


Try-Catch lets your program hande errors gracefully. Instead of crashing, JavaScript runs your backup plan in the catch block

 */

try {
    //code that might fail goes here
    let result = 10/0;
    console.log(result);
    undefinedFunction();
    console.log("This line will NOT run.");
} catch (error) {
    //This only runs if something goes wrong
    console.log("An error occured: " + error.message + " " + error.name);
}
console.log("The program continues here.");

/**
 try {

}catch {

}finally {

}

 */

//finally block always runs, whether or not an error occured. 
//to be used for cleanup tasks like showing a "loading done" message

function loadUserData (userId) {
    console.log("Starting to load data....");
    try {
        if (userId <= 0) {
            throw new Error("User ID must be greater than 0");
        }
        console.log("Data loaded for user: " + userId)
    } catch (error) {
        console.log("Failed: " + error.message)
    } finally {
        console.log("Loading complete. Closing connection.")
    }
}
loadUserData(-1)

//we can create our own errors, custom errors using the throw keyword
function registerStudent (name, age) {
    try {
        if (!name || name.trim() === "") {
            throw new Error ("Name cannot be empty!");
        }
        if (age < 16 || age > 60) {
            throw new Error("Age must be between 16 and 60. Got: " + age)
            
        }
        console.log("Student registered: " + name + ", Age: " + age)
    } catch (error) {
        console.log("Registration failed: " + error.message)
    }
}

registerStudent("",22);
registerStudent("Kemi", 12)
registerStudent("Bola Okafor", 22)
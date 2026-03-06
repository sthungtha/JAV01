// ===============================
// Variables (var, let, const)
// ===============================
var myVar = "This is a var variable"; // var variable
let myLet = 42; // let variable
const myConst = [1, 2, 3]; // const variable

// Extra practice variables
var city = "Swansea";
let isLearning = true;
const pi = 3.14159;

// ===============================
// Functions
// ===============================

// Named function
function namedFunction() {
    console.log("This is a named function.");
}
namedFunction();

// Anonymous function assigned to a variable
let anonymousFunction = function() {
    console.log("This is an anonymous function.");
};
anonymousFunction();

// Built-in function (parseInt example)
let numberString = "123";
let parsedNumber = parseInt(numberString);
console.log("Parsed number using parseInt:", parsedNumber);

// Extra practice: arrow function
const arrowFunction = () => {
    console.log("Hello from an arrow function!");
};
arrowFunction();

// ===============================
// Conditional Statements
// ===============================

// If/else conditional statement
let condition = true;
if (condition) {
    console.log("Condition is true.");
} else {
    console.log("Condition is false.");
}

// Switch conditional statement
let day = 3;
switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thursday");
        break;
    case 5:
        console.log("Friday");
        break;
    default:
        console.log("Weekend");
}

// Extra practice: nested if
if (myLet > 40) {
    if (isLearning) {
        console.log("Learning and number is greater than 40.");
    }
}

// ===============================
// Arrays
// ===============================
let stringArray = ["apple", "banana", "cherry"]; // array of strings
let numberArray = [1, 2, 3, 4, 5]; // array of numbers
let mixedArray = ["text", 42, true]; // array of mixed data types

// Extra practice: array with objects
let people = [
    { name: "Alice", age: 22 },
    { name: "Bob", age: 30 },
    { name: "Charlie", age: 28 }
];

// ===============================
// Looping through arrays
// ===============================
for (let i = 0; i < stringArray.length; i++) {
    console.log("String array element:", stringArray[i]);
}

// Extra practice: for...of loop
for (let person of people) {
    console.log(person.name + " is " + person.age + " years old.");
}

// ===============================
// Objects
// ===============================
let person = {
    firstName: "John",
    lastName: "Doe",
    age: 30,
    fullName: function() {
        return this.firstName + " " + this.lastName;
    }
};

// Accessing object properties
console.log("Person's first name:", person.firstName);
console.log("Person's full name:", person.fullName());

// Extra practice: add new property dynamically
person.country = "UK";
console.log("Person's country:", person.country);

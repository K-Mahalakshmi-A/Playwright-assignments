
// Task 1: Function Declaration 
// Create a function named `userProfile` that takes a `name` as a parameter and logs “Hello, 
// <name>!" to the console.

const { setTimeout } = require("timers/promises")

console.log("Task 1: Function Declaration")

function userProfile(name1)
{
    console.log("hello " + name1);
    
}

userProfile("Hamritha")


// Task 2: Arrow Function 
// Create an arrow function named `double` that takes a number as a parameter and returns 
// double its value.

console.log("Task 2: Arrow Function");
let double = (a) => a+a
console.log(double(5))

// Task 3: Anonymous Function 
// Use an anonymous function with `setTimeout` to log `"This message is delayed by 2 seconds"` 
// after 2 seconds. 

console.log("Task 3: Anonymous Function ")

let abc = function ()
{
    global.setTimeout(() => {
  console.log("This message is delayed by 2 seconds")
}, 2000);
}

console.log( "first statement " )
abc()

// Task 4: Callback Function 
// Create a function named `getUserData` that takes a callback function as a parameter. Inside 
// `getUserData`, simulate fetching data with `setTimeout` and then call the callback function 
// with a user object after 3 seconds. 
// Call the `getUserData` function and log the user's name and age using the callback function.



function getUserData(callback) {
  global.setTimeout(() => {
    let user = { name: "Alice", age: 25 };
    callback(user); // call the callback with the user object
  }, 3000);
}

// Call getUserData and log the user's details
getUserData((user) => {
    console.log("Task 4: Callback Function")
  console.log("User's name:", user.name);
  console.log("User's age:", user.age);
});

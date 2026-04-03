


const { log } = require("node:console")
const { reverse } = require("node:dns")

// 1.takes an integer as input and prints `Odd` if the number is odd and `"Even"` if the number is even.

console.log("1. Odd Even")
for (let i=1; i<=10;i++) {
    if(i%2==0)
    {
        console.log(i + " = even")
    }
    else
    {
        console.log(i + " = Odd")
    }
}

//2. Provide a string, reverses it, and checks if the reversed string is a palindrome

console.log("2.Provide a string, reverses it, and checks if the reversed string is a palindrome")
let strname = "hamritha"
strname = strname.toLowerCase()
let revname =""
let lenOfString = strname.length

function getstring1()
{
   for(let i=lenOfString-1;i>=0;i--)
   {
    revname = revname + strname.charAt(i)
   }
   console.log("The reversed string is: " + revname)

   if (revname==strname)
   {
    console.log("The provided String " + strname + " is a palindrome") 
   }
   else
   {
    console.log("The provided String " + strname + " is NOT a palindrome")
   }
   
}
getstring1()

//3.determines if a number is positive, negative, or zero and returns a corresponding string indicating the type

console.log("3.determines if a number is positive, negative, or zero and returns a corresponding string indicating the type.")

let negative = " is negative value";
let zero = " is zero";
let positive = " is positive value";

let j = 0;
for (let i = j - 3; i <= 3; i++) {
    if (i < 0) {
        console.log(i + negative);
    } 
    else if (i === 0) {
        console.log(i + zero);
    } 
    else {
        console.log(i + positive);
    }
}

// JavaScript code with `if-else` for browser launch messages, and with `switch` for test type messages.

console.log("4.JavaScript code with `if-else` for browser launch messages, and with `switch` for test type messages.");

let browserName= "chrome"

if (browserName== "chrome")
{
    console.log("Brower is chrome");
}
else 
{
    console.log("Not a chrome browser");
}

let testType = "regression"

switch (testType)
{
    case "sanity" :
    console.log("sanity testing");
    break
    case "regression" :
    console.log("regression testing");
    break
    default:
        console.log("smoke testing");
           
}

// evaluates a student's score and prints their grade using a switch statement to assess score ranges.

console.log("5.evaluates a student's score and prints their grade using a switch statement to assess score ranges");

let studentScore = 91

switch(true)
{
    case (studentScore >=90) :
        console.log("1st grade");
        break
    case (studentScore <90 && studentScore >=60): 
    console.log("2nd grade");
    break
    case (studentScore < 60) :
        console.log("3rd grade");
        break
        
}

//JavaScript code that prints odd numbers between 1 and 25
console.log("6.JavaScript code that prints odd numbers between 1 and 25");

for(let i=1;i<=25;i++)
{
    if(i%2!=0)
    {
        console.log(i); 
    }
}
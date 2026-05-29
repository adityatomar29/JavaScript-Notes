// Js is included inside body using script src tag and can also be written in html page as internal js 
// EcmaScript : It is a standard for JS

// +, -, *, /, **(Exponentiation), % (modulus), ++ -- (Pre/Post Increment Decrement)

// var vs let  vs const : var variables are initialised with undefined whereas let and const are not initialised 

// var is globally scoped 
var a = "abc";
var a = 67 // var can be updated and redeclared within its scope 
console.log(a);

// let is block scoped, let can be updated but can't be redeclared

let b = "Michi";
b = 76; // Redeclare

{
    let b = 98;
    console.log(b)
}
console.log(b)

// const can't be updated and can't be redeclared
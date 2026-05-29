/*
This is a multi line comment
*/

// JS is dynamically typed and we can change type of variables in runtime

// Primitive data types: null, number, string, symbol, undefined, boolean, bigint (NNSSBBU)


// Object: Non primitive data type (key value pairs)

let z = {
    name : "Aditya",
    "job code" : 5600
} 

console.log(z);
console.log(z['job code']);
z.salary = 5245;
console.log(z);

// Conditionals in JS :

let age = 28;

if (age > 18){
    console.log("You can drive");
}
else{
    console.log("You can't drive");
}

// Ternary operator:

(age > 18)? console.log("You can drive") : console.log("You can't drive");


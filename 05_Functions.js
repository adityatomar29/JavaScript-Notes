// Functions in JS :
let a = 1;

function sum(a, b) {
    console.log(a + b);
}

sum(5, 8)

function sum(a, b) {
    console.log(a + b);
    return a + b; // return returns a value 
}

let result = sum (25, 65);

console.log("The sum of two numbers is: ", result);

// Arrow function :

const func1 = (x) => {
    console.log("This is an arrow function", x);
}

func1(443);


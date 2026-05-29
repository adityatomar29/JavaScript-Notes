// Map filter reduce are higher order array methods 

// Map(): Creates a new array by performing some operation on each array element

let arr = [41, 45, 77, 87, 78, 54];

let a = arr.map((value, index, array) => {
    console.log(value, index, array);
    return value * 5;
})
console.log(a)

// Filter() : Filters the array elements with a function provided and creates a new array

let arr2 = [7, 6, 4, 65, 12, 24, 4, 65];
let a2 = arr2.filter((a) => {
    return a < 10;
})
console.log(a2);

// reduce() : Reduces an array to a single value 

let arr3 = [1, 2, 1, 3, 4, 5, 12, 4, 6, 7];

let a3 = arr3.reduce((h1, h2) => {
    return h1 + h2;
})
console.log(a3);
// Arrays are variables/collection of items and are accessed using a index. Arrays are mutable

let marks = [91, 32, 73, 94, null, "Soichiro"];
console.log(marks);
marks[6] = "Sagimori";
marks[2] = "Gen";

for(i=0; i<(marks.length); i++){
    console.log(marks[i]);
}

console.log(typeof(marks));

// Sorting in Ascending and Descending sequence:
let num = [551, 42, 22, 3, 14, 5, 6, 7, 229, 66];
console.log(num.sort()) // Sorts alphabetically

let compare = (a, b) => {
    return a - b; // For Descending use b - a
}
console.log(num.sort(compare)) // Sorts numerically 

// Slicing 
let new_num = num.slice(2, 6);
console.log(new_num);

// Array Methods :

/* 

    .toString(), 
    .join(separator)- joins all elements of array with separator  and rerturns a string,
    .pop()- removes last element and returns it, 
    .push(), 
    .shift()- removes first element and returns it, 
    .unshift()- Add element in starting of array, 
    .delete array[i]- Array length is not affected as it puts empty item in that place, 
    arr1.concat(arr2),
    .sort()- Modifies original array (sorts alphabetically not numerically)  
    .reverse()
    .splice(position to add, No of items to remove, Elements to be added)- Returns deleted items and modifies array
    .slice()- slices out a piece from an array. Creates a new array 
*/


// Loops with Array : 

// For Each 

num.forEach((element) => {
    console.log(element*2);
})

// For of 

// Array.from() : Converts to an array 
let name = "Aditya";
let arr = Array.from(name);
console.log(arr);

for (let i of num){
    console.log(i);
}

// for...in : Returns the keys of object(array) 

for (let i in num){
    console.log(i);
    console.log(num[i]);
}

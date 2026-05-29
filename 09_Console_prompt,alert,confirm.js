// console.log(console);

obj = {a: 1, b:2, c:3, d:4};
console.table(obj);
console.table(console);

console.warn("This is a warning");

console.time("forloop");
for(let i=0; i < 5; i++){
    console.log(233);
}
console.timeEnd("forloop");
 
alert("This is an alert")
prompt("Enter a number")
confirm("Are you sure")
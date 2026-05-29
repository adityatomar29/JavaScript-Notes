// There are multiple loops in JS : for, for in, for of, while, do while

// for loop
for (let i = 0; i < 10; i++){ // goes from 0 to 9 
    console.log(a+i);
}

// for in loop

let obj = {
    name : "Aditya",
    role : "Developer",
    company: "Microsoft"
}

for (const key in obj) {
        const element = obj[key];
        console.log(key, element);
}

// for of loops
for(let b of 'Michi'){ // Should be an iterable
    console.log(b);
}

// while loop 
let i = 0
while(i < 5){
    console.log(i);
    i+=1;
}

// do while loop : while loop which executes at least once before evaluating condition

let j = 0
do{
    console.log(j);
    j++;
}while(j < 6)

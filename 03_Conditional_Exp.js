// In js we have 3 conditional statements : if, if-else, if-elseif-if 

let a = prompt("Enter your age: ");
a = Number.parseInt(a); // Typecasting to integer

if(a<0){
    alert("This is an invalid age.");
}
else if(a<18 && a>6){
    alert("You are teenager.");
}
else{
    alert("You can drive");
}


// Switch case statements 

let exp = "papaya";
switch(exp){
    case 'oranges':
        console.log("It is an orange");
        break; // If we don't use break then all cases will execute along with default after the match is done 
    case 'mangoes':
        console.log("It is a mango");
        break;
    default:
        console.log("Sorry, couldn't find your exp");
}


// Ternary Operators 
// condition? exp1(yes) :exp2(no)
console.log("You can", age<18? "not drive" : "drive");

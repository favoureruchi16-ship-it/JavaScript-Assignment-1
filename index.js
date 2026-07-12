// 1. print Number from 1 to 20 using for loop
for ( i=1; i <= 20; i++) {
    console.log(i);
}

// 2. print Even Numbers from 2 to 20 using for loop
for ( x=2; x <= 20; x+=2) {
    console.log(x);
}

// 3. Array loop. using a loop ro print each fruit on a new line
const fruit=["Apple","Orange","Banana","Mango","Pineapple"]
for (k=0; k < fruit.length; k++) {
    console.log(fruit[k])
}

// 4. count Array Names. print states and length of states
const states=["Lagos","Kano","Rivers","Oyo","Enugu","Kaduna","Delta"]
for (z=0; z < states.length; z++) {
    console.log(states[z])
}
console.log(states.length)

// 5. Objects. create an object of student and a name decribing them
const student = {
    firstName: "David",
    lastName: "Michael",
    age: 22,
    course: "computer science",
};
const message = `My name is ${student.firstName} ${student.lastName} i am ${student.age} years old, i study ${student.course}`
console.log(message)

// 6. Age checker 
let age=25
if (age < 18) {
    console.log("Too young");
} else if (age >= 18 || age <= 30) {
    console.log("You can register");
} else {
    console.log("Registration closed")
}

// 7. login validation
let username = "";
let password = "";
if (username && password) {
    console.log("Login Successful")
} else {
    console.log("Username and Password required") 
}

// 8. Ternary operators
let score = 65
console.log(score >=50? "pass" : "Fail")

// 9. logical operators
let hasID = true;
let hasTicket = false;
if (hasID && hasTicket) {
    console.log("You may enter")
} else {
    console.log("Access denied")
}

// 10. loop through students name, special message for john
const studentsName =["David","Sarah","John","Mary","Peter"]
for( y=-0; y < studentsName.length; y++) {
    console.log(studentsName[y])
}
if ( studentsName[y] === "John") {
    console.log("John is present");
} else {
    console.log("David is present")
}

// 11. Exam grade checker
let examscore = 65
if (examscore >= 70) {
    console.log("Excellent")
} else if (examscore >= 60){
    console.log("Very Good")
} else if (examscore >= 50){
        console.log("Pass")
} else {
    console.log("Fail") 
}

// 1. Simple function
function greet() {
    alert("Hello world");
    console.log("Hello world");
}

greet();

// 2. Function with a parameter
function greeting(name) {
    alert(`Hello ${name}`);
    console.log(`Hello ${name}`);
}

greeting("Juwon");

// 3. Addition
function addTwoNumbers(x, y) {
    console.log(x + y);
}

addTwoNumbers(10, 20);
addTwoNumbers(2, 3);
addTwoNumbers(25, 30);

// 4. Multiplication
function multiplyNumbers(a, b) {
    console.log(a * b);
}

multiplyNumbers(15, 3);

// 5. Modulo
function moduloNumber(x, y) {
    console.log(x % y);
}

moduloNumber(15, 3);

// 6. Subtraction
function subtract(x, y) {
    console.log(x - y);
}

subtract(15, 3);

// 7. Arrow function
const arrFunc = (name, course) => {
    console.log(`My name is ${name} and I am taking ${course}`);
};

arrFunc("Ife", "Javascript");

// 8. Grade calculator
const getGrade = (score) => {
    if (score >= 70) {
        console.log(`Your score is ${score}. Your grade is A`);
    } else if (score >= 60) {
        console.log(`Your score is ${score}. Your grade is B`);
    } else if (score >= 50) {
        console.log(`Your score is ${score}. Your grade is C`);
    } else {
        console.log("Please retake the exam");
    }
};

getGrade(20);
getGrade(60);
getGrade(15);

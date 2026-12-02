
 // 1. EVEN OR ODD NUMBER

function checkNumber(number) {
    if (number % 2 === 0) {
        return "Even number";
    } else {
        return "Odd number";
    }
}

console.log("QUESTION 1: EVEN OR ODD");
console.log(checkNumber(10));
console.log(checkNumber(7));
console.log(checkNumber(24));

// 2. POSITIVE, NEGATIVE OR ZERO

function checkValue(number) {
    if (number > 0) {
        return "Positive number";
    } else if (number < 0) {
        return "Negative number";
    } else {
        return "Zero";
    }
}

console.log("QUESTION 2: POSITIVE, NEGATIVE OR ZERO");
console.log(checkValue(15));
console.log(checkValue(-8));
console.log(checkValue(0));


// 3. AGE ELIGIBILITY CHECKER


function checkEligibility(age) {
    if (age >= 18) {
        return "You are eligible to vote";
    } else {
        return "You are not eligible to vote";
    }
}

console.log("QUESTION 3: AGE ELIGIBILITY");
console.log(checkEligibility(20));
console.log(checkEligibility(16));
console.log(checkEligibility(18));

// 4. SIMPLE CALCULATOR

function calculate(num1, num2, operator) {
    if (operator === "+") {
        return num1 + num2;
    } else if (operator === "-") {
        return num1 - num2;
    } else if (operator === "*") {
        return num1 * num2;
    } else if (operator === "/") {
        if (num2 === 0) {
            return "Cannot divide by zero";
        }
        return num1 / num2;
    } else {
        return "Invalid operator";
    }
}

console.log("QUESTION 4: SIMPLE CALCULATOR");
console.log(calculate(10, 5, "+"));
console.log(calculate(10, 5, "-"));
console.log(calculate(10, 5, "*"));
console.log(calculate(10, 5, "/"));
console.log(calculate(10, 0, "/"));
console.log(calculate(10, 5, "%"));



// 5. DISCOUNT CALCULATOR


function calculateDiscount(price) {
    if (price > 50000) {
        return price - (price * 0.10);
    } else if (price >= 20000) {
        return price - (price * 0.05);
    } else {
        return price;
    }
}

console.log("QUESTION 5: DISCOUNT CALCULATOR");
console.log(calculateDiscount(60000));
console.log(calculateDiscount(30000));
console.log(calculateDiscount(15000));



// 6. EMPLOYEE BONUS CALCULATOR

function calculateBonus(salary, experience) {
    if (salary > 100000 && experience >= 5) {
        return salary * 0.20;
    } else if (salary > 100000 || experience >= 5) {
        return salary * 0.10;
    } else {
        return 0;
    }
}

console.log("QUESTION 6: EMPLOYEE BONUS");
console.log(calculateBonus(150000, 6));
console.log(calculateBonus(120000, 3));
console.log(calculateBonus(80000, 2));

// 7. ATM WITHDRAWAL SYSTEM

function withdrawMoney(balance, amount) {
    if (amount <= 0) {
        return "Invalid withdrawal amount";
    } else if (amount > 100000) {
        return "Withdrawal limit exceeded";
    } else if (amount > balance) {
        return "Insufficient funds";
    } else {
        return balance - amount;
    }
}

console.log("QUESTION 7: ATM WITHDRAWAL");
console.log(withdrawMoney(200000, 50000));
console.log(withdrawMoney(30000, 40000));
console.log(withdrawMoney(200000, 120000));
console.log(withdrawMoney(200000, 0));

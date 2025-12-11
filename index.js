// N3
let age1 = 17;
let age2 = 22;
if (age1 > age2) {
    console.log("First is older");
} else if (age1 < age2) {
    console.log("Second is older");
} else if (age1 === age2) {
    console.log("Same age");
}

// N4
let salary1 = 2700
let salary2 = 2700
if (salary1 > salary2) {
    console.log("First earns more");
} else if (salary1 < salary2) {
    console.log("Second earns more");
} else if (salary1 === salary2) {
    console.log("Same salary");
}

// N5
let string1 = "stringX";
let string2 = "stringY";
if (string1 === string2) {
    console.log("This strings are identical");
} else {
    console.log("This strings aren't identical");
}

// N6
let temperature = 14;
if (temperature < 30 ) {
    console.log("Too hot");
} else if (30 >= temperature >= 20) {
    console.log("Perfect");
} else if (20 > temperature >= 10) {
    console.log("A bit chilly");
} else if (temperature < 10) {
    console.log("Cold");
}

// N7
let login = "user";
let password = "password";
if (login === true && password === true) {
    console.log("Successfully logged in!");
} else if (login === false && password === true) {
    console.log("Incorrect user");
} else if (login === true && password === false) {
    console.log("Incorrect password");
}

// N8
let number = 53;
if (number % 2 === 0) {
    console.log("Even Number");
} else if (number % 2 > 0) {
    console.log("Odd Number");
} else {
    console.log("Invalid input");
}

// N9
let price = 70;
if (price < 50) {
    console.log("No discount");
} else if (100 >= price >= 50) {
    console.log("10% discount");
} else if (price > 100) {
    console.log("20% discount");
}

// N10
let color = "yellow";
if (color === "red") {
    console.log("Stop")
} else if (color === "yellow") {
    console.log("Wait")
} else if (color === "green") {
    console.log("Go")
} else {
    console.log("Malfunction")
}

// Combined Task
let score = 45;
if (score >= 90) {
    console.log("A")
} else if (90 > score >= 80) {
    console.log("B")
} else if (80 > score >= 70) {
    console.log("C")
} else if (70 > score >= 60) {
    console.log("D")
} else if (60 > score) {
    console.log("F")
} else {
    console.log("Invalid input")
}
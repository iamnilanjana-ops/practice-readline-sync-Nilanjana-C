const input = require('readline-sync');

// Ask for the user's name
let userName = input.question("Hello! What's your name? ");
console.log(`Welcome to the quiz, ${userName}!\n`);

// Ask 5 questions
let answer1 = input.question("1. What data type is used to store text in JavaScript? ");
let answer2 = input.question("2. What value represents 'nothing' in JavaScript? ");
let answer3 = Number(input.question("3. Enter a number: ")); // number input
let answer4 = input.question("4. What operator is used to add two numbers together? ");
let answer5 = input.question("5. True or False: JavaScript is case-sensitive. ");

// Print the answers
console.log("\nThank you for completing the quiz! Here are your answers:");
console.log(`1. ${answer1}`);
console.log(`2. ${answer2}`);
console.log(`3. ${answer3}`);
console.log(`4. ${answer4}`);
console.log(`5. ${answer5}`);

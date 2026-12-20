// JS Assignment Chapters 21 to 42

// Chapter 21-25
// STRING METHODS

// Question :- 1
// let firstName = prompt("Please enter your first name");
// let lastName = prompt("Please enter your second name");
// let fullName = firstName + " " + lastName;

// console.log("Good evening " + fullName + "!");


// Question :- 2
// let phone = prompt("What's your favourite phone model??");

// document.write(`  <h3>My favourite phone is: ${phone} <br> Length of string: ${phone.length} </h3>`);


// Question :- 3
// let str = "Pakistani";
// let indexOfN = str.indexOf("n");

// document.write(`<h3>String : ${str} <br> Index of 'n' : ${indexOfN} </h3>`);


// Question :- 4
// let str = "Hello World";
// let indexOfL = str.lastIndexOf("l");

// document.write(`<h3>String : ${str} <br> Last Index of 'l' : ${indexOfL} </h3>`);


// Question :- 5
// let str = "Pakistani";
// let charAt3 = str.charAt(3);

// document.write(`<h3>String : ${str} <br> Character at Index 3 is : ${charAt3} </h3>`);


// Question :- 6
// let firstName = prompt("Please enter your first name");
// let lastName = prompt("Please enter your second name");
// let fullName = firstName.concat(" ", lastName);

// console.log("Good evening ".concat(fullName, "!"));


// Question :- 7
// let city = "Hyderabad";
// let city2 = city.replace("Hyderabad" , "Islamabad");

// document.write(`<h3>City : ${city} <br> After replacement : ${city2} </h3>`);


// Question :- 8
// let message = "Ali and Sami are best friends. They play cricket and football together.";
// let rep = message.replaceAll("and", "&");

// document.write(`<h3>message : ${message} <br> After replacement : ${rep} </h3>`);


// Question :- 9
// let num1 = "472";
// let num2 = Number(num1);

// document.write(`<h3>Value : ${num1} <br> Type : ${typeof num1} <br> Value : ${num1} <br> Type : ${typeof num2} </h3>`)


// Question :- 10
// let userInput = prompt("Please enter your favourite thing!..");

// document.write(`<h3> User input : ${userInput} <br> Upper Case : ${userInput.toUpperCase()} </h3>`);


// Question :- 11
// let userInput = prompt("Please enter your favourite coding language!..");
// let titleCase = userInput.charAt(0).toUpperCase() + userInput.slice(1).toLowerCase();

// document.write(`<h3> User input : ${userInput} <br> Upper Case : ${titleCase} </h3>`);


// Question :- 12
// var num = 35.36;
// var result = num.toString().replace(".", "");

// document.write(`<h3> Number : ${num} <br> Result : ${result} </h3>`);


// Question :- 13
// let username = prompt("Please enter your name!..");

// for (let i = 0; i < username.length; i++) {
//  let code =  username.charCodeAt(i);

//   if (code === 33 || code === 44 || code === 46 || code === 64) {
//     alert("Please enter a valid username");
//     break;
//   }
// }


// Question :- 14
// let bakery = ["cake", "apple pie", "cookie", "chips", "patties"];

// let searchItem = prompt("Welcome to Rabia's Bakery. What do you want to order sir/ma'am?");

// let normalizedItem = searchItem ? searchItem.trim().toLowerCase() : "";

// if (!normalizedItem) {
//     document.write("Please enter an item to search.");
// } else {
//     let isFound = false;
//     let foundIndex = -1;

//     for (let i = 0; i < bakery.length; i++) {
//         if (bakery[i] === normalizedItem) {
//             isFound = true;
//             foundIndex = i;
//             break;
//         }
//     }

// if (isFound) {
//     document.write(`${normalizedItem} is <b> available </b> at index ${foundIndex} in our bakery `);
// } else {
//     document.write(`We are sorry. ${normalizedItem} is <b> not available </b> in our bakery`);
// }

// }


// Question :- 15
// let password = prompt("Please enter your password");

// let hasLetter = false;
// let hasNumber = false;

// for (let i = 0; i < password.length; i++) {
//     let code = password.charCodeAt(i);

//     if (code >= 48 && code <= 57) {
//         hasNumber = true;
//     } else if ((code >= 65 && code <= 90) || (code >= 97 && code <= 122)) {
//         hasLetter = true;
//     }
// }

// let startsWithNumber = false;

// if(password.charCodeAt(0) >= 48 && password.charCodeAt(0) <= 57) {
//     startsWithNumber = true;
// }

// if(password.length >= 6 && !startsWithNumber && hasLetter && hasNumber) {
//     alert("Valid Password!");
// } else {
//     alert("Enter Password: " + password + "\nPlease enter a valid password.");
// }


// Question :- 16
// let uni = "University of Karachi";
// let result = uni.split("");

// for(let i = 0; i < result.length; i++) {
//     document.write(`${result[i]}<br>`);
// }


// Question :- 17
// let str = prompt("Enter a text!");
// let result = str.charAt(str.length-1);

// document.write(`<h3> User Input : ${str} <br> Last Character of input : ${result} </h3>`);


// Question :- 18
// let str = "The quick brown fox jumps over the lazy dog";
// let result = str.toLowerCase();
// let words = result.split(" ");
// let count = 0;

// for(let i = 0; i < words.length; i++) {
//     if (words[i] === "the") {
//         count++;
//     }
// }

// document.write(`<h3> Text : ${str} <br> There are ${count} occurrence(s) of word 'the' </h3>`);


// Chapter 26-30
// MATHS METHODS

// Question :- 1
// let num = prompt("Enter a positive number please!");
// let roundValue = Math.round(num);
// let floorValue = Math.floor(num);
// let ceilValue = Math.ceil(num);

// document.write(`<h3> number : ${num} <br> round off value : ${roundValue} <br> floor value : ${floorValue} <br> ceil value : ${ceilValue} </h3>`);


// Question :- 2
// let num = prompt("Enter a negative floating point number please!");
// let roundValue = Math.round(num);
// let floorValue = Math.floor(num);
// let ceilValue = Math.ceil(num);

// document.write(`<h3> number : ${num} <br> round off value : ${roundValue} <br> floor value : ${floorValue} <br> ceil value : ${ceilValue} </h3>`);


// Question :- 3
// let num = Number(prompt("Enter a number please!"));
// let absValue = Math.abs(num);

// document.write(`<h3> The absolute value of ${num} is ${absValue} </h3>`)


// Question :- 4
// let dice = Math.floor(Math.random() * 6) + 1;

// document.write(`<h3> random dice value : ${dice} </h3>`);


// Question :- 5
// let coin = Math.floor(Math.random() * 2) + 1;
// let result = coin === 2 ? "Heads" : "Tails";

// document.write(`<h3> ${coin} <br> random coin value : ${result} </h3>`);


// Question :- 6
// let randomNum = Math.floor(Math.random() * 100) + 1;

// document.write(`<h3> random number between 1 to 100 : ${randomNum} </h3>`);


// Question :- 7
// let userInput = prompt("Enter your weight in kilograms");
// let weight = parseFloat(userInput);

// document.write(`<h3> The weight of user is ${weight} Kilograms. </h3>`);


// Question :- 8
// let secretNum = Math.floor(Math.random() * 10) + 1;
// let num = Number(prompt("Enter a number between 1 to 10!"));

// if (num === secretNum) {
//     alert("Bingoo! You winn..")
// } else {
//     alert("Try againn please!")
// }



// Chapter 31-34
// DATE METHODS


// Question :- 1
// let currentDate = new Date();

// document.write(`<h3> ${currentDate} </h3>`);


// Question :- 2
// let months = ["January", "February", "March", "April", "May", "June",
//     "July", "August", "September", "October", "November", "December"];

// let now = new Date();
// let currentMonth = months[now.getMonth()];
// alert(`Current Month : ${currentMonth}`);


// Question :- 3
// let days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
// let today = days[new Date().getDay()].slice(0, 3);

// alert(`Today is ${today}`);


// Question :- 4
// let day = new Date();
// let today = day.getDay();

// if (today === 0 || today === 6) {
//    document.write(`<h3> It's Fun day! </h3>`);
// } 


// Question :- 5
// let date = new Date();
// let dayOfMonth = date.getDate();

// if (dayOfMonth < 16) {
//     document.write(`<h3> First fifteen days of the month </h3>`);
// } else {
//      document.write(`<h3> Last days of the month </h3>`);
// }


// Question :- 6
// let now = new Date();
// let ms = now.getTime();
// let mins = ms / (1000 * 60);

// document.write(`<h3> Current Date : ${now} <br> Elapsed milliseconds since January 1, 1970 : ${ms} <br> Elapsed minutes since January 1, 1970 : ${mins} </h3>`);


// Question :- 7
// let now = new Date();
// let hours = now.getHours();

// if (hours < 12) {
//     alert("It's AM");
// } else {
//     alert("It's PM");
// }


// Question :- 8
// let laterDate = new Date(2020, 11, 31);
// document.write(`<h3> Later Date : ${laterDate} </h3>`);


// Question :- 9
// let ramadanDate = new Date(2015, 5, 18);
// let now = new Date();
// let diffMs = now.getTime() - ramadanDate.getTime();
// let daysPassed = Math.floor(diffMs / (1000 * 60 * 60 * 24));

// alert(`${daysPassed} days have passed since 1st Ramadan, 2015`);


// Question :- 10
// let start2015 = new Date(2015, 0, 1);
// let refDate = new Date(2015, 11, 5, 22, 50, 16);
// let secondsElapsed = Math.floor((refDate.getTime() - start2015.getTime()) / 1000);

// document.write(`<h3> On reference date ${refDate}, <br> ${secondsElapsed} seconds had passed since beginning of 2015 </h3>`);


// Question :- 11
// let now = new Date();
// let currentHour = now.getHours();

// let adjusted = new Date(now.getTime());
// adjusted.setHours(currentHour - 1);

// document.write(`<h3> current date: ${now} <br> 1 hour ago, it was ${adjusted} </h3>`);


// Question :- 12
// let now = new Date();
// let pastDate = new Date(now.getTime);
// pastDate.setFullYear(now.getFullYear() - 100);

// alert(`current date : ${now}\n100 years back, it was ${pastDate}`);


// Question :- 13
// let age = prompt("Enter your age pleasee!");
// let currentYear = new Date().getFullYear();
// let birthYear = currentYear - age;

// document.write(`<h3> Your age is ${age} <br> Your birth year is ${birthYear} </h3> `);


// Question :- 14
// let months = ["January", "February", "March", "April", "May", "June",
//      "July", "August", "September", "October", "November", "December"];
//      let now = new Date();
//      let currentMonth = months[now.getMonth()];

//      let customerName = "Rabia Zubair";
//      let units = 410;
//      let chargesPerUnit = 16;
//      let lateSurcharge = 350;

//      netAmount = units * chargesPerUnit;
//      grossAmount = netAmount + lateSurcharge;

//      document.write(`<h2> K-Electric Bill </h2> <h3> Customer Name : ${customerName} <br> Month : ${currentMonth} <br> Number of units : ${units} <br> Charges per unit : ${chargesPerUnit.toFixed(2)} <br><br> Net Amount Payable (within due date) : ${netAmount.toFixed(2)} <br> Late Payment surcharge : ${lateSurcharge.toFixed(2)} <br> Gross Amount Payable (after due date) : ${grossAmount.toFixed(2)} </h3> `);



// Chapter 35-38
// FUNCTION


// Question :- 1
// function displayDateTime() {

// let currentDate = new Date();
// document.write(`<h3> ${currentDate} </h3>`);

// }

// displayDateTime();


// Question :- 2
// function userName() {

// let firstName = prompt("Please enter your first name");
// let lastName = prompt("Please enter your last name");
// let fullName = firstName + " " + lastName;

// alert(`Have a good day ${fullName}!`);


// }

// userName();


// Question :- 3
// function addNumbers(firstNum, lastNum) {
//     return firstNum + lastNum;
// }

// let firstNum = Number(prompt("Enter first number please!"));
// let lastNum = Number(prompt("Enter last number please!"));
// let sum = addNumbers(firstNum, lastNum);

// alert(`The sum of ${firstNum} and ${lastNum} is ${sum}`);


// Question :- 4
// function calculator(num1, num2, operator) {
//     switch (operator) {
//         case "+":
//             return num1 + num2;
//             case "-":
//             return num1 - num2;
//             case "*":
//             return num1 * num2;
//             case "/":
//             return num2 === 0 ? "Cannot divide by zero" : num1 / num2;
//             case "%":
//             return num2 === 0 ? "Cannot divide by zero" : num1 % num2;
//             default:
//                 return "Invalid operator";
//     }
// }

// let num1 = Number(prompt("Enter first number:"));
// let num2 = Number(prompt("Enter second number:"));
// let operator = prompt("Enter operator (+, -, *, /, %):");

// let result = calculator(num1, num2, operator);
// document.write(`<h3> Result: ${result} </h3>`);


// Question :- 5
// function squareNum(num) {
// return num * num;
// }

// let num = Number(prompt("Enter a number to square:"));
// let squared = squareNum(num);
// document.write(`<h3> Square of ${num} is : ${squared} </h3>`);


// Question :- 6
// function factorial(n) {
//   if (n < 0) return "Factorial not defined for negative numbers";
//   let fact = 1;
//   for (let i = 2; i <= n; i++) {
//     fact *= i;
//   }
//   return fact;
// }

// let n = Number(prompt("Enter a number to find its factorial:"));
// let result = factorial(n);
// document.write(`<h3> Factorial of ${n} is : ${result} </h3>`);


// Question :- 7
// function showCounting(start, end) {
// let output = [];
// if (start <= end) {
//     for (let i = start; i <= end; i++) output.push(i);
// } else {
//     for (let i = start; i >= end; i--) output.push(i);
// }

// document.write(`<p> ${output.join(", ")} </p>`)

// }

// let start = Number(prompt("Enter start number:"));
// let end = Number(prompt("Enter end number:"));
// showCounting(start, end);


// Question :- 8
// function calculateHypotenuse(base, perpendicular) {
//     function calculateSquare(num) {
//         return num * num;
//     }

//     let hypotenuseSquared = calculateSquare(base) + calculateSquare(perpendicular);
//     return Math.sqrt(hypotenuseSquared);

// }

// let base = Number(prompt("Enter base of the right triangle:"));
// let perpendicular = Number(prompt("Enter perpendicular of the right triangle:"));
// let hypotenuse = calculateHypotenuse(base, perpendicular);

// document.write(`<h3>Hypotenuse is: ${hypotenuse}</h3>`);


// Question :- 9
// function calculateArea(width, height) {
//     return width * height
// }

// let areaByValue = calculateArea(5, 10);
// document.write(`<h3> Area (values): ${areaByValue} </h3>`);

// let recWidth = Number(prompt("Enter rectangle width:"));
// let recHeight = Number(prompt("Enter rectangle height:"));
// let areaByVariables = calculateArea(recWidth, recHeight);
// document.write(`<h3> Area (variables): ${areaByVariables} </h3>`);


// Question :- 10
// function isPalindrome(str) {

//     let cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, "");
//     let reversed = cleaned.split("").reverse().join("");
//     return cleaned === reversed;

// }

// let word = prompt("Enter a word or phrase to check for palindrome:");
// let result = isPalindrome(word);

// document.write(result ? `<h3> ${word} is a palindrome. </h3>` : `<h3> ${word} is not a palindrome. </h3>`);


// Question :- 11
// function capitalizeWords(str) {
//     if (!str) return "";

//     let words = str.split(" ");
//     let result = [];

//     for (let i = 0; i < words.length; i++) {
//         let word = words[i];
//         if (word.length > 0) {
//             let firstLetter = word[0].toUpperCase();
//             let rest = word.slice(1);
//             result.push(firstLetter + rest);
//         } else {
//             result.push("");
//         }
//     }

//     return result.join(" ");
// }

// let sentence = prompt("Enter a sentence:");
// if (sentence !== null) {
//     let titleCased = capitalizeWords(sentence);
//     document.write(`<h3>${titleCased}</h3>`);
// }


// Question :- 12
// function findLongestWord(str) {
//     if (!str) return "";

//     let words = str.split(" ");
//     let longest = "";

//     for (let i = 0; i < words.length; i++) {
//         if (words[i].length > longest.length) {
//             longest = words[i];
//         }
//     }

// return longest;

// }

// let sentence = prompt("Enter a sentence:");
// if (sentence !== null) {
//     let longestWord = findLongestWord(sentence);
//     document.write(`<h3> EXAMPLE STRING : ${sentence} <br> EXPECTED OUTPUT: ${longestWord}</h3>`);
// }


// Question :- 13
// function countLetter(str, letter) {
//     if (!str || !letter) return 0;

//     let count = 0;
//     for (let i = 0; i < str.length; i++) {
//         if (str[i] === letter) {
//             count++;
//         }
//     }

// return count;

// }

// let text = prompt("Enter a string:");
// let targetLetter = prompt("Enter a letter to count:");

// if (text !== null && targetLetter !== null) {
//     let occurrences = countLetter(text, targetLetter);
//     document.write(`<h3>Occurrences of '${targetLetter}' in '${text}': ${occurrences}</h3>`);
// }


// Question :- 14
// function calcCircumference(radius) {
//     let circumference = 2 * Math.PI * radius;
//     document.write(`<h3>The circumference is ${circumference.toFixed(2)}</h3>`);
// }

// function calcArea(radius) {
//     let area = Math.PI * radius * radius;
//     document.write(`<h3>The area is ${area.toFixed(2)}</h3>`);
// }

// let radius = Number(prompt("Enter the radius of the circle:"));
// if (radius > 0) {
//     calcCircumference(radius);
//     calcArea(radius);
// } else {
//     document.write(`<h3>Please enter a valid positive radius.</h3>`);
// }



// Chapter 38-42
// FUNCTIONS, SWITCH STATEMENTS, WHILE... DO-WHILE LOOPS


// Question :- 1
// function power(a, b) {
//     if (b === 0) return 1;
//     let isNegative = b < 0;
//     let exp = isNegative ? -b : b;
//     let result = 1;

//     for (let i = 0; i < exp; i++) {
//         result *= a;
//     }
//     return isNegative ? 1 / result : result;
// }

// let a = Number(prompt("Enter base number (a):"));
// let b = Number(prompt("Enter exponent (b):"));
// let answer = power(a, b);
// document.write(`<h3>${a} raised to ${b} is: ${answer}</h3>`);


// Question :- 2
// function isLeapYear(year) {
//     return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
// }

// let yearInput = prompt("Enter a year:");
// if (yearInput !== null && yearInput.trim() !== "") {
//     let year = Number(yearInput);
//     let leap = isLeapYear(year);
//     document.write(
//         leap
//             ? `<h3>${year} is a leap year.</h3>`
//             : `<h3>${year} is not a leap year.</h3>`
//     );
// }


// Question :- 3
// function findS(a, b, c) {
//     return (a + b + c) / 2;
// }

// function triangleArea(a, b, c) {
//     let s = findS(a, b, c);
//     let area = Math.sqrt(s * (s - a) * (s - b) * (s - c));
//     return area;
// }

// let aInput = prompt("Enter side a:");
// let bInput = prompt("Enter side b:");
// let cInput = prompt("Enter side c:");

// if (aInput !== null && bInput !== null && cInput !== null) {
//     let a = Number(aInput);
//     let b = Number(bInput);
//     let c = Number(cInput);
//     let area = triangleArea(a, b, c);
//     document.write(`<h3>Area of triangle: ${area}</h3>`);
// }


// Question :- 4
// function calcAverage(m1, m2, m3) {
//     return (m1 + m2 + m3) / 3;
// }

// function calcPercentage(m1, m2, m3) {
//     let total = m1 + m2 + m3;
//     return (total / 300) * 100;
// }

// function mainFunction() {
//     let m1Input = prompt("Enter marks of subject 1 (out of 100):");
//     let m2Input = prompt("Enter marks of subject 2 (out of 100):");
//     let m3Input = prompt("Enter marks of subject 3 (out of 100):");

//     if (m1Input !== null && m2Input !== null && m3Input !== null) {
//         let m1 = Number(m1Input);
//         let m2 = Number(m2Input);
//         let m3 = Number(m3Input);

//         let avg = calcAverage(m1, m2, m3);
//         let percent = calcPercentage(m1, m2, m3);

//         document.write(`<h3>Average: ${avg}</h3>`);
//         document.write(`<h3>Percentage: ${percent}%</h3>`);
//     }
// }

// mainFunction();


// Question :- 5
// function customIndexOf(str, char) {
//     for (let i = 0; i < str.length; i++) {
//         if (str[i] === char) {
//             return i;
//         }
//     }
//     return -1;
// }

// let text = prompt("Enter a word or sentence:");
// let ch = prompt("Enter one character to find:");

// if (text !== null && ch !== null) {
//     let index = customIndexOf(text, ch);
//     document.write(`<h3>Index of "${ch}": ${index}</h3>`);
// }


// Question :- 6
// function removeVowels(sentence) {
//     let result = "";

//     for (let i = 0; i < sentence.length; i++) {
//         let ch = sentence[i];
//         let lower = ch.toLowerCase();

//         if (
//             lower !== "a" &&
//             lower !== "e" &&
//             lower !== "i" &&
//             lower !== "o" &&
//             lower !== "u"
//         ) {
//             result = result + ch;
//         }
//     }

//     return result;
// }

// let line = prompt("Enter a sentence (max 25 characters):");
// if (line !== null) {
//     if (line.length > 25) {
//         document.write(`<h3>Please enter 25 characters or less.</h3>`);
//     } else {
//         let withoutVowels = removeVowels(line);
//         document.write(`<h3>Without vowels: ${withoutVowels}</h3>`);
//     }
// }


// Question :- 7
// function isVowel(ch) {
//     switch (ch.toLowerCase()) {
//         case "a":
//         case "e":
//         case "i":
//         case "o":
//         case "u":
//             return true;
//         default:
//             return false;
//     }
// }

// function countDoubleVowels(text) {
//     let count = 0;

//     for (let i = 0; i < text.length - 1; i++) {
//         if (isVowel(text[i]) && isVowel(text[i + 1])) {
//             count++;
//         }
//     }

//     return count;
// }

// let line = prompt("Enter a sentence:");
// if (line !== null) {
//     let totalPairs = countDoubleVowels(line);
//     document.write(`<h3>Occurrences of two vowels in succession: ${totalPairs}</h3>`);
// }


// Question :- 8
// function toMeters(km) {
//     return km * 1000;
// }

// function toFeet(km) {
//     return km * 3280.84;
// }

// function toInches(km) {
//     return km * 39370.1;
// }

// function toCentimeters(km) {
//     return km * 100000;
// }

// let kmInput = prompt("Enter distance between two cities in km:");
// if (kmInput !== null && kmInput.trim() !== "") {
//     let km = Number(kmInput);
//     document.write(`<h3>Meters: ${toMeters(km)}</h3>`);
//     document.write(`<h3>Feet: ${toFeet(km).toFixed(2)}</h3>`);
//     document.write(`<h3>Inches: ${toInches(km).toFixed(2)}</h3>`);
//     document.write(`<h3>Centimeters: ${toCentimeters(km)}</h3>`);
// }


// Question :- 9
// function calculateOvertimePay(hoursWorked) {
//     if (hoursWorked > 40) {
//         let extraHours = hoursWorked - 40;
//         return extraHours * 12;
//     }
//     return 0;
// }

// let hoursInput = prompt("Enter total hours worked:");
// if (hoursInput !== null && hoursInput.trim() !== "") {
//     let hours = Number(hoursInput);
//     let pay = calculateOvertimePay(hours);
//     document.write(`<h3>Overtime Pay: Rs. ${pay}</h3>`);
// }


// Question :- 10
// function calculateNotes(amount) {
//     let hundreds = Math.floor(amount / 100);
//     let remaining = amount % 100;

//     let fifties = Math.floor(remaining / 50);
//     remaining = remaining % 50;

//     let tens = Math.floor(remaining / 10);

//     document.write(
//         `<h3>you will have ${hundreds} hundred notes ${fifties} fifty notes ${tens} ten notes.</h3>`
//     );
// }

// let amountInput = prompt("Enter amount to withdraw:");
// if (amountInput !== null && amountInput.trim() !== "") {
//     let amount = Number(amountInput);
//     calculateNotes(amount);
// }




// COMPLETEDDD
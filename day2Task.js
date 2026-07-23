/* ASSIGNMENT DAY 02

Q1. Number Precision
0.1 + 0.2 is not exactly equal to 0.3 because JavaScript stores decimal numbers approximately.
So a very small precision error occurs.
Example:0.1 + 0.2 = 0.30000000000000004
*/

console.log(0.1 + 0.2);
function areFloatsEqual(a, b, epsilon = 1e-10) {
    return Math.abs(a - b) < epsilon;
}

console.log(areFloatsEqual(0.1 + 0.2, 0.3)); // true
console.log(areFloatsEqual(0.5 + 0.5, 1));   // true
console.log(areFloatsEqual(0.1, 0.2));       // false



// Q2. Number Parsing
function parseNumber(input) {
    if (typeof input !== "string") {
        return NaN;
    }
    input = input.trim();
    if (input === "") {
        return NaN;
    }
    let number = Number(input);
    if (Number.isNaN(number)) {
        return NaN;
    }

    return number;
}

console.log(parseNumber("123"));       // 123
console.log(parseNumber(" 45.67 "));   // 45.67
console.log(parseNumber("0xFF"));      // 255
console.log(parseNumber(""));          // NaN
console.log(parseNumber("abc"));       // NaN

/*
Comparison:
Number("123abc") = NaN
parseInt("123abc") = 123
parseFloat("123abc") = 123

Number("") = 0
Our function = NaN

Number("0xFF") = 255
parseInt("0xFF") = 255
parseFloat("0xFF") = 0
*/

// Q3. Math Object Methods
let arr = [];
while (arr.length < 10) {
    let random = Math.floor(Math.random() * 100) + 1;
    if (!arr.includes(random)) {
        arr.push(random);
    }
}

arr.sort((a, b) => a - b);
console.log(arr);


// Q4. String Immutability
let str = "JavaScript";
str[0] = "j";
console.log(str);

// Output: JavaScript
// Strings are immutable in JavaScript.
// Their characters cannot be changed directly.
// So str[0] = "j" has no effect.

function replaceAt(str, index, char) {
    if (index < 0 || index >= str.length) {
        return str;
    }
    return str.slice(0, index) + char + str.slice(index + 1);
}

console.log(replaceAt("JavaScript", 0, "j")); // javaScript
console.log(replaceAt("hello", 1, "a"));      // hallo

// Q5. String Methods Challenge

function extractDomain(email) {
    email = email.trim();
    // Check if email contains exactly one @
    if (email.indexOf("@") === -1 || email.indexOf("@") !== email.lastIndexOf("@")) {
        return "Invalid Email";
    }
    let parts = email.split("@");
    if (parts[0] === "" || parts[1] === "") {
        return "Invalid Email";
    }

    return parts[1];
}

console.log(extractDomain(" john.doe@example.com ")); // example.com
console.log(extractDomain("abc@gmail.com"));          // gmail.com
console.log(extractDomain("abc@@gmail.com"));         // Invalid Email
console.log(extractDomain("abcdef"));                 // Invalid Email


// Q6. Template Literals & Tagged Templates
function highlight(strings, ...values) {
    let result = "";
    for (let i = 0; i < strings.length; i++) {
        result += strings[i];
        if (i < values.length) {
            result += "[[" + values[i] + "]]";
        }
    }

    return result;
}

const name = "Alice";
const age = 25;

console.log(highlight`Name: ${name}, Age: ${age}`);
// Output: Name: [[Alice]], Age: [[25]]

// Q7. Array Creation & Access Patterns
// 1. Using Array Literal
const matrix1 = [
    [1, 0, 0],
    [0, 1, 0],
    [0, 0, 1]
];

// 2. Using Array.from()
const matrix2 = Array.from({ length: 3 }, (_, i) =>
    Array.from({ length: 3 }, (_, j) => (i === j ? 1 : 0))
);

// 3. Using new Array()
const matrix3 = new Array(3);
for (let i = 0; i < 3; i++) {
    matrix3[i] = new Array(3);
    for (let j = 0; j < 3; j++) {
        if (i === j) {
            matrix3[i][j] = 1;
        } else {
            matrix3[i][j] = 0;
        }
    }
}

// Row 2, Column 3 (1-based indexing)

console.log(matrix1[1][2]); // 0
console.log(matrix2[1][2]); // 0
console.log(matrix3[1][2]); // 0

// Q8. Array Mutability
const arr = [1, 2, 3];
arr.push(4);
console.log(arr); // [1,2,3,4]

// arr = [5,6,7];
// Error: Assignment to constant variable.

/*
Reason: const prevents reassignment of the variable,
but the contents of the array can still be changed.
So push() works because it modifies the same array.
Reassigning arr creates a new array,
which is not allowed.
*/

function freezeArray(arr) {
    return Object.freeze(arr);
}
const nums = freezeArray([10, 20, 30]);

// nums.push(40);      // Error
// nums[0] = 100;      // Will not change

console.log(nums);

// Q9. Array Methods — splice vs slice

let arr = [10, 20, 30, 40, 50];
let sliced = arr.slice(1, 3);
let spliced = arr.splice(1, 3);

console.log(arr);      // [10, 50]
console.log(sliced);   // [20, 30]
console.log(spliced);  // [20, 30, 40]

/*
Difference:
slice() does not change the original array.
It returns a new array.

splice() changes the original array.
It removes or adds elements and returns the removed elements.
*/

// Q10. Multi-dimensional Array Operations
function flattenAndSum(matrix) {
    let flatArray = [];
    let sum = 0;
    for (let row of matrix) {
        for (let num of row) {
            flatArray.push(num);
            sum += num;
        }
    }

    console.log(flatArray);
    return sum;
}

console.log(flattenAndSum([[1, 2], [3, 4], [5, 6]]));
// Flattened Array: [1,2,3,4,5,6]
// Sum: 21


// Q11. String Array Conversion

function reverseWords(sentence) {
    let words = sentence.split(" ");
    words.reverse();
    return words.join(" ");
}

console.log(reverseWords("The quick brown fox"));
// fox brown quick The

console.log(reverseWords("JavaScript is fun"));
// fun is JavaScript


// Q12. Interview Puzzle — Array-like Objects
function test() {
    console.log(Array.isArray(arguments));
    // false
    console.log(arguments.length);
    // 3
    console.log(arguments[0]);
    // 1

    // arguments.forEach(arg => console.log(arg));
    // Error because arguments is not a real array.

    const argsArray = Array.from(arguments);
    console.log(Array.isArray(argsArray));
    // true
    argsArray.forEach(arg => console.log(arg));
}

test(1, 2, 3);

/*
Explanation: arguments is an array-like object.
It has:
1. Indexes
2. length property
But it is not an actual array,so array methods like forEach(), map(), filter() etc. cannot be used directly.
We can convert it into an array using:
Array.from(arguments)
or
[...arguments]
*/
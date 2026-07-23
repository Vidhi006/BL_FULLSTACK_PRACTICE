/* ASSIGNMENT DAY 01
Q1. REPL Exploration (Basic)
Outputs:
> 0.1 + 0.2
0.30000000000000004
JavaScript stores decimal numbers approximately.Since 0.1 and 0.2 cannot be stored exactly,
adding them gives a very small extra value.That's why the result is 0.30000000000000004 instead of exactly 0.3.
*/

// typeof NaN
console.log(typeof NaN);
// Output: "number"
// NaN means "Not a Number", but according to JavaScript specification it is still of type number.

// "5" - 3
console.log("5" - 3);
// Output: 2
// The - operator converts strings into numbers.

// "5" + 3
console.log("5" + 3);
// Output: "53"
// Reason:
// The + operator performs string concatenation when
// one operand is a string.

//Q2. Strict Mode & Variable Declaration
// This code gives an error:
//
// "use strict";
// x = 10;
// console.log(x);
// Error: ReferenceError: x is not defined
// In strict mode, variables must be declared before use.
// Correct Code

"use strict";
let x = 10;
console.log(x);

//Q3. Data Types & typeof

function getType(value) {
    if (value === null)
        return "null";
    if (Array.isArray(value))
        return "array";
    if (typeof value === "number") {
        if (Number.isNaN(value))
            return "NaN";
        if (!Number.isFinite(value))
            return "Infinity";
    }
    return typeof value;
}

console.log(getType(null));        // null
console.log(getType([]));          // array
console.log(getType({}));          // object
console.log(getType(NaN));         // NaN
console.log(getType(Infinity));    // Infinity
console.log(getType("hello"));     // string
console.log(getType(42));          // number
console.log(getType(undefined));   // undefined

//Q4. Truthy & Falsy Values

console.log(Boolean(""));
// false
// Empty string is falsy.

console.log(Boolean("0"));
// true
// Non-empty strings are truthy.

console.log(Boolean(0));
// false
// Zero is falsy.

console.log(Boolean(" "));
// true
// String containing space is not empty.

console.log(Boolean([]));
// true
// Arrays are objects, and all objects are truthy.



//Q5. Type Coercion Challenge

console.log(1 + "2" + "2");
// "122"

console.log(1 + +"2" + "2");
// "32"
// +"2" converts "2" to number.
// 1 + 2 = 3
// 3 + "2" = "32"

console.log(1 + -"1" + "2");
// "02"
// -"1" converts to -1.
// 1 + (-1) = 0
// 0 + "2" = "02"

console.log(+"1" - "1" + "2");
// "02"
// +"1" -> 1
// "1" -> 1
// 1 - 1 = 0
// 0 + "2" = "02"

console.log("A" - "B" + "2");
// "NaN2"
// "A" and "B" cannot convert to numbers.
// Result becomes NaN.
// NaN + "2" -> "NaN2"

console.log("A" - "B" + 2);
// NaN
// NaN + 2 remains NaN.

//Q6. Methods of Primitives
let str = "hello";

console.log(str.toUpperCase());
// HELLO

console.log(str.length);
// 5

// Even though strings are primitives,
// JavaScript temporarily creates a String object
// so methods like toUpperCase() can be used.

str.test = 5;

console.log(str.test);
// undefined

/*
Reason:

Primitives are immutable.
When we access a method or property,
JavaScript creates a temporary wrapper object.
After the operation completes,
that temporary object is destroyed.
Therefore custom properties do not persist.
*/



//Q7. String Primitive Methods
function slugify(sentence) {

    let result = sentence.trim().toLowerCase();
    let cleaned = "";
    for (let ch of result) {
        if (
            (ch >= "a" && ch <= "z") ||
            (ch >= "0" && ch <= "9") ||
            ch === " "
        ) {
            cleaned += ch;
        }
    }
    let words = cleaned.split(" ");
    let filtered = [];

    for (let word of words) {
        if (word !== "") {
            filtered.push(word);
        }
    }

    return filtered.join("-");
}

console.log(slugify(" Hello World!! "));
// hello-world

console.log(slugify(" JavaScript   Assignment Day 01 "));
// javascript-assignment-day-01



//Q8. Number Primitive Methods
function formatCurrency(amount) {
    const rounded = Number(amount).toFixed(2);

    return Number(rounded).toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

console.log(formatCurrency(123456.789));
// 1,23,456.79

console.log(formatCurrency(-9876543.456));
// -98,76,543.46

console.log(formatCurrency(1000));
// 1,000.00
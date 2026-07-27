// Q7

// Original Function
function sum() {
    let total = 0;
    for (let i = 0; i < arguments.length; i++) {
        total += arguments[i];
    }
    return total;
}
console.log(sum(10, 20, 30)); // 60

// Rest Parameters
function sum(...numbers) {
    let total = 0;
    for (let i = 0; i < numbers.length; i++) {
        total += numbers[i];
    }
    return total;
}

console.log(sum(10, 20, 30));       // 60
console.log(sum(5, 15, 25, 35));    // 80

/*
Advantages of Rest Parameters over arguments

1. Rest parameters are a real array.

- Rest parameters return an actual array.
- Therefore, array methods like map(), filter(), reduce(),
  forEach(), etc., can be used directly.

Example:

function demo(...nums) {
    console.log(Array.isArray(nums)); // true
}
arguments is NOT a real array.

2. Rest parameters work with arrow functions.
Example:
const add = (...nums) => nums.reduce((a, b) => a + b, 0);
Arrow functions do not have their own 'arguments' object,
so rest parameters are the recommended way.

3. Cleaner and easier to read.

Instead of:
function sum() {
    console.log(arguments);
}

We can write:
function sum(...numbers) {
    console.log(numbers);
}

The parameter name clearly indicates that all remaining
arguments are stored in the 'numbers' array.


Summary
arguments
Available in regular functions.
Array-like object (not a real array).
Cannot directly use array methods.
Not available in arrow functions.

Rest Parameters (...args)
ES6 feature.
Returns a real array.
 Supports array methods.
Works in arrow functions.
More readable and modern syntax.
*/
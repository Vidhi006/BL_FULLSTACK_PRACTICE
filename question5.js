// 

const person = { name: "Alice" };
const numbers = [1, 2, 3];

// 1. Modify an object property
person.name = "Bob";
console.log(person);

/*
Valid 
Output:
{ name: "Bob" }

Explanation:
- 'const' prevents reassignment of the variable.
- It does NOT make the object immutable.
- We can modify the properties of the object.
*/

// 2. Reassign the object
// person = { name: "Charlie" };

/*
Invalid 
Output:
TypeError: Assignment to constant variable.
Explanation:
- 'const' variables cannot be reassigned.
- The reference stored in 'person' cannot point to a new object.
*/

// 3. Modify an array
numbers.push(4);
console.log(numbers);

/*
Valid 
Output:
[1, 2, 3, 4]
Explanation:
- Arrays are objects in JavaScript.
- 'push()' modifies the existing array.
- The array reference remains the same.
*/

// 4. Reassign the array
// numbers = [5, 6, 7];
/*
Invalid 
Output:
TypeError: Assignment to constant variable.
Explanation:
- The array reference cannot be changed.
- 'const' prevents reassignment.
*/

// 5. Freeze the object
Object.freeze(person);
person.name = "Dave";

console.log(person);

/*
Output (Non-strict mode):
{ name: "Bob" }

Explanation:
- Object.freeze() makes the object immutable.
- Existing properties cannot be changed.
- New properties cannot be added.
- Existing properties cannot be deleted.
- In non-strict mode, modifying a frozen object fails silently.
- In strict mode ("use strict"), it throws a TypeError.
*/



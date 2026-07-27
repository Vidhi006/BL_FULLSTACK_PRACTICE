// Q6

/*
1. Array Spread (...):
   const copy = [...original];

2. Object Spread (...):
   const copy = { ...original };

A shallow copy copies only the first level of properties.
- Primitive values (number, string, boolean, etc.) are copied by value.
- Nested objects and arrays are copied by reference.

Therefore, if a nested object is modified through the copy,
the original object is also affected because both variables
point to the same nested object in memory.
*/

// Example with Nested Object
const original = {
    name: "Alice",
    address: {
        city: "New York",
        zip: "10001"
    },
    hobbies: ["Reading", "Coding"]
};

// Shallow copy using spread operator
const copy = { ...original };

// Modify nested object
copy.address.city = "London";

// Modify nested array
copy.hobbies.push("Gaming");

console.log("Original:", original);
console.log("Copy:", copy);

/*
Output:

Original:
{
  name: 'Alice',
  address: { city: 'London', zip: '10001' },
  hobbies: [ 'Reading', 'Coding', 'Gaming' ]
}

Copy:
{
  name: 'Alice',
  address: { city: 'London', zip: '10001' },
  hobbies: [ 'Reading', 'Coding', 'Gaming' ]
}

Explanation:
- Only the top-level object was copied.
- address and hobbies still reference the same objects.
- Changing nested data through copy also changes original.
*/

function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
}

// Original object
const person = {
    name: "John",
    age: 22,
    address: {
        city: "Delhi"
    },
    skills: ["JavaScript", "React"]
};

// Create deep copy
const clonedPerson = deepClone(person);

// Modify cloned object
clonedPerson.address.city = "Mumbai";
clonedPerson.skills.push("Node.js");

console.log("Original Person:", person);
console.log("Cloned Person:", clonedPerson);

/*
Output:

Original Person:
{
  name: 'John',
  age: 22,
  address: { city: 'Delhi' },
  skills: [ 'JavaScript', 'React' ]
}

Cloned Person:
{
  name: 'John',
  age: 22,
  address: { city: 'Mumbai' },
  skills: [ 'JavaScript', 'React', 'Node.js' ]
}

Explanation:
- JSON.parse(JSON.stringify(obj))
  creates completely new nested objects and arrays.
- The original object remains unchanged.
*/


/*
Summary
Spread Operator (...)
const copy = [...array];
const copy = { ...object };
Copies only the first level.
Nested objects/arrays share the same reference.
Called a "Shallow Copy".

Deep Clone

function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
}

Creates completely independent copies.
Nested objects and arrays are also cloned.
Changes in the clone do NOT affect the original.

Limitation of JSON-based Deep Clone:
- Does NOT clone functions.
- Does NOT preserve undefined values.
- Does NOT preserve Date objects (become strings).
- Does NOT work with Map, Set, RegExp, BigInt, or circular references.
- Suitable only for JSON-serializable data.
*/
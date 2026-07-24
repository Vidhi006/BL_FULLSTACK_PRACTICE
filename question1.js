/* 
Q1. 
Difference:
- forEach is used when we just want to perform an action on each element.
  It does not return a new array.
- map is used when we want to transform each element and create a new array.
  It automatically returns a new array.

For this task, map is preferred because our goal is to create a new array with doubled values.
*/

// Original array
const arr = [1, 2, 3, 4, 5];

// Using forEach
const doubledForEach = [];
arr.forEach((num) => {
    doubledForEach.push(num * 2);
});
console.log("Using forEach:", doubledForEach);


// Using map
const newArr = arr.map((num) => {
    return num * 2;
});
console.log("Using map:", newArr);

/*
Output:
Using forEach: [2, 4, 6, 8, 10]
Using map: [2, 4, 6, 8, 10]

Why map is preferred?
- map is made for creating a new array.
- The code is shorter and easier to read.
- With forEach, we have to create an empty array and use push() manually.
*/
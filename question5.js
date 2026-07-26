//Q5

// 1. Using Set
function uniqueElementsSet(arr) {
  return [...new Set(arr)];
}

// 2. Using filter + indexOf
function uniqueElementsFilter(arr) {
  return arr.filter((value, index) => {
    return arr.indexOf(value) === index;
  });
}

// Example

const numbers = [1, 2, 3, 2, 4, 5, 1, 6, 3, 7];

console.log("Original Array:");
console.log(numbers);

console.log("\nUsing Set:");
console.log(uniqueElementsSet(numbers));

console.log("\nUsing filter + indexOf:");
console.log(uniqueElementsFilter(numbers));


// Comparison

/*
1. Using Set
Advantages:
- Very short and simple code.
- Preserves insertion order.
- Fast for large arrays.

Time Complexity:
- O(n)

Space Complexity:
- O(n)


2. Using filter + indexOf
Advantages:
- Does not require Set.
- Easy to understand.

Disadvantages:
- indexOf() searches the array every time.
- Becomes slow for large arrays.

Time Complexity:
- O(n²)

Space Complexity:
- O(n)


Conclusion
- For small arrays, both methods work well.
- For large arrays, using Set is much faster because it runs in O(n) time,
  whereas filter + indexOf runs in O(n²) time.
- In modern JavaScript, using Set is the preferred approach for removing duplicates.
*/
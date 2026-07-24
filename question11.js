//Q11
const arr = [[1, 2], [3, 4], [5, 6]];
// Using reduce()
const flattenReduce = arr.reduce((result, current) => {
    return result.concat(current);
}, []);
console.log("Using reduce:", flattenReduce);

// Using reduceRight()
const flattenReduceRight = arr.reduceRight((result, current) => {
    return result.concat(current);
}, []);
console.log("Using reduceRight:", flattenReduceRight);

/*
Output:

Using reduce:
[1, 2, 3, 4, 5, 6]

Using reduceRight:
[5, 6, 3, 4, 1, 2]


Difference:
- reduce() processes the array from left to right.
- reduceRight() processes the array from right to left.

When to use reduceRight():
- When the order of processing matters.
- For right-to-left operations like reversing data,
  processing nested structures from the end,
  or evaluating expressions from right to left.
*/
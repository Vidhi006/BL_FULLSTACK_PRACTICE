//Q6. Method Chaining
const numbers= [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const result = numbers
    .filter((num)=>num%2!==0)
    .map((num)=>num*num)
    .reduce((sum, num) => sum + num, 0);

console.log(result);

// Output:
// 165
/*
Time Complexity:
filter() -> O(n)
map() -> O(n)
reduce() -> O(n)

Overall Time Complexity = O(n)
Although the array is traversed three times, constants are ignored in Big O notation.
So, O(n) + O(n) + O(n) = O(3n) = O(n).
*/
//Q11

// Memoization Function
function memoize(fn) {
  const cache = new Map();
  return function (...args) {
    // Convert arguments into a unique string key
    const key = JSON.stringify(args);
    // Return cached result if available
    if (cache.has(key)) {
      console.log("Returning from cache...");
      return cache.get(key);
    }
    // Otherwise compute the result
    console.log("Computing result...");
    const result = fn(...args);
    cache.set(key, result);

    return result;
  };
}

// Expensive Function
const slowAdd = (a, b) => {
  console.log("Performing expensive operation...");
  return a + b;
};

// Create Memoized Function
const fastAdd = memoize(slowAdd);

// Example
console.log(fastAdd(2, 3));
// Computes and stores result

console.log(fastAdd(2, 3));
// Returns cached result

console.log(fastAdd(5, 10));
// Computes

console.log(fastAdd(5, 10));
// Returns cached result

console.log(fastAdd(10, 20));
// Computes
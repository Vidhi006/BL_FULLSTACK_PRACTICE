//Q6

// 1. Union
// Combines all unique elements from both sets.

function union(setA, setB) {
  return new Set([...setA, ...setB]);
}

// 2. Intersection
// Returns elements that are present in both sets.


function intersection(setA, setB) {
  const result = new Set();

  setA.forEach(value => {
    if (setB.has(value)) {
      result.add(value);
    }
  });

  return result;
}

// 3. Difference
// Returns elements present in setA but not in setB.

function difference(setA, setB) {
  const result = new Set();

  setA.forEach(value => {
    if (!setB.has(value)) {
      result.add(value);
    }
  });

  return result;
}

// 4. Symmetric Difference
// Returns elements that are in either setA or setB
// but not in both.

function symmetricDifference(setA, setB) {
  const result = new Set();

  setA.forEach(value => {
    if (!setB.has(value)) {
      result.add(value);
    }
  });

  setB.forEach(value => {
    if (!setA.has(value)) {
      result.add(value);
    }
  });

  return result;
}

// Example

const setA = new Set([1, 2, 3, 4]);
const setB = new Set([3, 4, 5, 6]);

console.log("Set A:", setA);
console.log("Set B:", setB);

console.log("\nUnion:");
console.log(union(setA, setB));
// Set {1, 2, 3, 4, 5, 6}

console.log("\nIntersection:");
console.log(intersection(setA, setB));
// Set {3, 4}

console.log("\nDifference (A - B):");
console.log(difference(setA, setB));
// Set {1, 2}

console.log("\nDifference (B - A):");
console.log(difference(setB, setA));
// Set {5, 6}

console.log("\nSymmetric Difference:");
console.log(symmetricDifference(setA, setB));
// Set {1, 2, 5, 6}
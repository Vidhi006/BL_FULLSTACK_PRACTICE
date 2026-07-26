//Q10

const myMap = new Map([
  ["a", 1],
  ["b", 2],
  ["c", 3]
]);

const mySet = new Set([10, 20, 30]);
// MAP ITERATION
console.log("===== MAP ITERATION =====");
// 1. Using for...of
console.log("\n1. for...of (Entries)");
for (const [key, value] of myMap) {
  console.log(key, value);
}
// Keys Only
console.log("\nKeys:");
for (const key of myMap.keys()) {
  console.log(key);
}
// Values Only
console.log("\nValues:");
for (const value of myMap.values()) {
  console.log(value);
}

// Entries
console.log("\nEntries:");
for (const entry of myMap.entries()) {
  console.log(entry);
}

// 2. Using forEach()
console.log("\n2. forEach()");

myMap.forEach((value, key) => {
  console.log(key, value);
});

// 3. Using Spread Operator + Array Methods
console.log("\n3. Spread Operator + Array Methods");

// Entries
[...myMap].forEach(([key, value]) => {
  console.log(key, value);
});

// Keys
console.log("\nKeys:");
[...myMap.keys()].map(key => console.log(key));

// Values
console.log("\nValues:");
[...myMap.values()].map(value => console.log(value));


// SET ITERATION
console.log("\n===== SET ITERATION =====");

// 1. Using for...of
console.log("\n1. for...of");
for (const value of mySet) {
  console.log(value);
}

// 2. Using forEach()
console.log("\n2. forEach()");
mySet.forEach(value => {
  console.log(value);
});

// 3. Using Spread Operator + Array Methods
console.log("\n3. Spread Operator + Array Methods");
[...mySet].forEach(value => {
  console.log(value);
});
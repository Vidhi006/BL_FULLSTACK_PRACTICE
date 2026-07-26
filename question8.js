//Q8

/*
Why WeakMap keys must be objects?
- WeakMap stores weak references to its keys.
- Only objects can be weakly referenced because they are stored by reference.
- Primitive values (number, string, boolean, null, undefined, symbol, bigint)
  are immutable values, not reference objects, so they cannot be weakly referenced.
*/

const weakMap = new WeakMap();
const obj = { id: 1 };

// Valid
weakMap.set(obj, "Private Data");

// Invalid (throws TypeError)
// weakMap.set("Alice", "Data");

/*
Why WeakMap is not enumerable?
WeakMap does NOT have:
- size
- keys()
- values()
- entries()
- forEach()

Reason:
If WeakMap allowed iteration, JavaScript would need to keep
track of every key. However, keys can disappear at any time
when garbage collection removes objects that have no other
references.
Therefore, enumeration would be unreliable and inconsistent.
*/

// Map Example

const map = new Map();
let user1 = { name: "Alice" };
map.set(user1, "Admin");
console.log(map.size); // 1

// Remove external reference
user1 = null;

/*
The object is still stored inside Map because Map keeps
a strong reference to its keys.
*/

console.log(map.size); // Still 1

// WeakMap Example

const weakMap2 = new WeakMap();
let user2 = { name: "Bob" };
weakMap2.set(user2, "Admin");
// Remove external reference
user2 = null;

/*
Now there are no strong references to the object.
Since WeakMap keeps only a weak reference,
the object becomes eligible for garbage collection.
We cannot check whether it was removed because WeakMap
doesn't provide:
- size
- keys()
- forEach()
- entries()
The JavaScript engine removes it automatically whenever
garbage collection runs.
*/

// Invalid WeakMap Operations

// console.log(weakMap2.size);      // undefined
// weakMap2.keys();                 // Error
// weakMap2.forEach(...);           // Error


// Valid Map Operations

console.log(map.size);      // 1
console.log(map.keys());    // Map Iterator
console.log(map.entries()); // Map Iterator

map.forEach((value, key) => {
  console.log(key, value);
});
/*
Q4

Part 1: List 5 key differences between Map and Object

1. Key Types
   - Object: Keys can only be strings or symbols.
   - Map: Keys can be of any data type (string, number, object, function, etc.).

2. Order of Elements
   - Object: Property order is not guaranteed in all cases.
   - Map: Maintains insertion order.

3. Size
   - Object: No built-in size property. Use Object.keys(obj).length.
   - Map: Has a built-in size property.

4. Iteration
   - Object: Not directly iterable. Need Object.keys(), Object.values(), or Object.entries().
   - Map: Directly iterable using for...of and has built-in methods like forEach().

5. Performance
   - Object: Better suited for storing structured data.
   - Map: Optimized for frequent insertion, deletion, and lookup operations.
*/

// Part 2: Word Frequency using Object

function countWordFrequencyObject(text) {
  const words = text.toLowerCase().split(/\s+/);
  const frequency = {};

  words.forEach(word => {
    if (frequency[word]) {
      frequency[word]++;
    } else {
      frequency[word] = 1;
    }
  });

  return frequency;
}

// Part 3: Word Frequency using Map
function countWordFrequencyMap(text) {
  const words = text.toLowerCase().split(/\s+/);
  const frequency = new Map();

  words.forEach(word => {
    if (frequency.has(word)) {
      frequency.set(word, frequency.get(word) + 1);
    } else {
      frequency.set(word, 1);
    }
  });

  return frequency;
}

// Example

const text = "apple banana apple orange banana apple";
console.log("Using Object:");
console.log(countWordFrequencyObject(text));
console.log("\nUsing Map:");
console.log(countWordFrequencyMap(text));

/*
Using Object
Advantages:
- Simple syntax.
- Good for small datasets.
- Commonly used for JSON-like data.

Disadvantages:
- Keys are limited to strings and symbols.
- No built-in size property.
- Not directly iterable.

Using Map
Advantages:
- Keys can be any data type.
- Maintains insertion order.
- Has built-in methods: set(), get(), has(), delete(), clear().
- Directly iterable.
- Provides size property.

Disadvantages:
- Slightly more verbose syntax.
- Not directly convertible to JSON.
*/
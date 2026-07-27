// Q8

function createCounter(initialValue = 0) {
    // Private variable
    let count = initialValue;
    return {
        // Increase count by 1
        increment() {
            count++;
        },
        // Decrease count by 1
        decrement() {
            count--;
        },
        // Return current value
        getValue() {
            return count;
        },
        // Reset to initial value
        reset() {
            count = initialValue;
        }
    };
}

// Create a counter starting from 10
const counter = createCounter(10);
console.log(counter.getValue()); // 10
counter.increment();
counter.increment();
console.log(counter.getValue()); // 12

counter.decrement();
console.log(counter.getValue()); // 11

counter.reset();
console.log(counter.getValue()); // 10

// Trying to access the private variable
console.log(counter.count); // undefined
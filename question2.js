//Q2.

// a. Using for loop

function filterFalsyFor(arr) {
    const result = [];

    for (let i = 0; i < arr.length; i++) {
        if (arr[i]) {
            result.push(arr[i]);
        }
    }

    return result;
}

const arr = [0, 1, false, 2, "", 3, null, "Hello", undefined, NaN, true];
console.log(filterFalsyFor(arr));

// 2. Using reduce()

function filterFalsyReduce(arr) {
    return arr.reduce((result, current) => {
        if (current) {
            result.push(current);
        }
        return result;
    }, []);
}
console.log(filterFalsyReduce(arr));


/*
Output:
Using for loop:
[1, 2, 3, "Hello", true]

Using reduce:
[1, 2, 3, "Hello", true]


Time Complexity Comparison

1. for loop  -> O(n)
   It checks every element once.

2. reduce() -> O(n)
   It also visits every element once.

3. filter() -> O(n)
   Native filter also loops through the array only one time.

Conclusion:
All three have the same time complexity O(n).
The difference is that filter() is shorter, cleaner and easier to read,
while for loop and reduce() are manual implementations.
*/
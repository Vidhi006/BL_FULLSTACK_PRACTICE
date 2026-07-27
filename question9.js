// Q9

// Original Code
var funcs = [];

for (var i = 0; i < 3; i++) {
    funcs.push(function () {
        console.log(i);
    });
}
funcs[0]();
funcs[1]();
funcs[2]();

/*
Output:
3
3
3

Explanation:
- 'var' is function-scoped, so only ONE variable 'i' exists.
- Each function closes over the same variable 'i'.
- After the loop finishes, i becomes 3.
- Therefore, every function prints 3.
*/

// Using let (ES6)
let funcs1 = [];
for (let j = 0; j < 3; j++) {
    funcs1.push(function () {
        console.log(j);
    });
}
funcs1[0]();
funcs1[1]();
funcs1[2]();

/*
Output:
0
1
2

Explanation:
- 'let' is block-scoped.
- A new variable 'j' is created for each iteration.
- Each function closes over its own copy of j.
*/

//Using IIFE (ES5)
var funcs2 = [];
for (var k = 0; k < 3; k++) {
    (function (value) {
        funcs2.push(function () {
            console.log(value);
        });
    })(k);
}
funcs2[0]();
funcs2[1]();
funcs2[2]();

/*
Output:
0
1
2

Explanation:
- The IIFE executes immediately during each iteration.
- It receives the current value of k as an argument.
- The parameter 'value' is a new variable for every iteration.
- Each function closes over its own 'value', so the outputs are 0, 1, and 2.
*/


/*Summary
Original (var)
Output:
3
3
3
Reason:
- One shared variable 'i'
- All closures reference the same variable.

Using let
Output:
0
1
2

Reason:
- New variable created for every iteration.

Using IIFE
Output:
0
1
2
Reason:
- IIFE creates a new scope on each iteration.
- Each closure stores a separate copy of the value.
*/
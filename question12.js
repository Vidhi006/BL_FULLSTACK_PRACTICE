// Q12

function outer() {
    var x = 10;
    function inner() {
        console.log(x);
    }
    x = 20;
    return inner;
}

var fn = outer();
fn();

/*
Output:
20

Explanation:
- outer() creates a variable x = 10.
- inner() forms a closure over x.
- Before returning inner(), x is updated to 20.
- A closure stores a reference to the variable, not a copy of its value.
- Therefore, when fn() is called later, it prints the latest value of x, which is 20.
*/


for (var i = 0; i < 3; i++) {
    (function(i) {
        setTimeout(function() {
            console.log(i);
        }, i * 1000);
    })(i);
}

/*
Output:
(after 0 sec) 0
(after 1 sec) 1
(after 2 sec) 2

Explanation:
- In every loop iteration, an IIFE (Immediately Invoked Function Expression)
  is executed.
- The current value of i is passed as an argument to the IIFE.
- The IIFE creates a new variable (its parameter i) for each iteration.
- The setTimeout callback forms a closure over this new variable.
- Therefore:
    First callback prints 0 after 0 seconds.
    Second callback prints 1 after 1 second.
    Third callback prints 2 after 2 seconds.
*/


/*
Why doesn't it print 3, 3, 3?
Normally, using var with setTimeout:
for (var i = 0; i < 3; i++) {
    setTimeout(function () {
        console.log(i);
    }, 1000);
}

Output:
3
3
3

Reason:
- There is only one variable i.
- After the loop ends, i becomes 3.
- All callbacks share the same variable through closure.

Why does the IIFE fix it?
(function(i) {
    ...
})(i);

- The IIFE creates a new scope for each iteration.
- The current value of i is copied into the IIFE parameter.
- Each callback closes over its own parameter.
- So each callback remembers a different value.

Iteration 1:
parameter i = 0

Iteration 2:
parameter i = 1

Iteration 3:
parameter i = 2

Therefore, the outputs are:
0
1
2

Summary
1. Closures capture variables by reference, not by value.

2. In Part 1:
   - inner() remembers x.
   - x changes from 10 to 20.
   - Output: 20.

3. In a normal var loop:
   - One shared variable.
   - Output: 3 3 3.

4. Using an IIFE:
   - New scope created every iteration.
   - Each callback gets its own copy.
   - Output: 0 1 2.

5. Using let would also solve the problem because let creates a new
   block-scoped variable for every loop iteration.
*/
// Q4
console.log(a);
var a = 10;

/*
Output:
undefined
Explanation:
- Variables declared with 'var' are hoisted to the top of their scope.
- During the creation phase, 'a' is initialized with 'undefined'.
- Therefore, console.log(a) prints 'undefined'.
- After that, a is assigned the value 10.

JavaScript treats it like:
var a;
console.log(a); // undefined
a = 10;
*/

console.log(b);
let b = 20;

/*
Output:
ReferenceError: Cannot access 'b' before initialization
Explanation:
- 'let' variables are also hoisted.
- However, they are NOT initialized immediately.
- They remain in the Temporal Dead Zone (TDZ) from the beginning of the scope
  until the declaration line is reached.
- Accessing them inside the TDZ throws a ReferenceError.

TDZ = Time between entering the scope and the variable declaration.
*/

for (var i = 0; i < 3; i++) {
    setTimeout(() => console.log(i), 100);
}
/*
Output:
3
3
3

Explanation:
- 'var' is function-scoped, not block-scoped.
- There is only ONE variable 'i' shared by all iterations.
- setTimeout executes after the loop finishes.
- By that time, i has become 3.
- Therefore, every callback prints 3.
*/


for (let j = 0; j < 3; j++) {
    setTimeout(() => console.log(j), 100);
}

/*
Output:
0
1
2

Explanation:
- 'let' is block-scoped.
- JavaScript creates a NEW variable 'j' for each loop iteration.
- Each callback closes over its own copy of j.
- Therefore, the callbacks print 0, 1, and 2.
*/


/*
1. Hoisting
- Hoisting moves declarations to the top of their scope before execution.
- 'var' is hoisted and initialized with undefined.
- 'let' and 'const' are hoisted but remain uninitialized until their declaration.

2. Temporal Dead Zone (TDZ)
- The TDZ is the period between entering a scope and the variable's declaration.
- Accessing a 'let' or 'const' variable during this period throws a ReferenceError.

3. Block Scoping
- 'var' is function-scoped, so it ignores block boundaries like loops and if-statements.
- 'let' and 'const' are block-scoped, meaning they exist only inside the block in which they are declared.

Summary:
- var → Hoisted + initialized as undefined + function-scoped.
- let → Hoisted + TDZ + block-scoped.
- const → Hoisted + TDZ + block-scoped + must be initialized when declared.
*/
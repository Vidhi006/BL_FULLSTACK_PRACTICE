// Q10

const myModule = (function () {
    // Private variable
    let secret = "This is a private secret";
    // Private method
    function privateMethod() {
        console.log("This is a private method.");
    }
    // Return public members
    return {
        // Public method
        publicMethod() {
            console.log("This is a public method.");
            privateMethod(); // Public method can access private method
        },
        // Public method to access private variable
        getSecret() {
            return secret;
        }
    };
})(); // IIFE executes immediately

// Using the module

myModule.publicMethod();

console.log(myModule.getSecret());

// Trying to access private members
console.log(myModule.privateMethod); // undefined
console.log(myModule.secret);        // undefined

// myModule.privateMethod(); //TypeError: myModule.privateMethod is not a function


/*
Output:

This is a public method.
This is a private method.
This is a private secret
undefined
undefined
*/


/*

1. IIFE (Immediately Invoked Function Expression)

(function () {
    // code
})();

- The function is created and executed immediately.
- It creates its own private scope.


2. Private Variable

let secret = "This is a private secret";

- 'secret' exists only inside the IIFE.
- It cannot be accessed directly from outside.


3. Private Method

function privateMethod() {
    console.log("This is a private method.");
}
- It is available only inside the IIFE.
- Only other functions inside the module can call it.

4. Public Method

publicMethod()

- Returned from the IIFE.
- Accessible using:
myModule.publicMethod();
- It can also call privateMethod() because both are inside the same closure.

5. getSecret()

getSecret() {
    return secret;
}

- Provides controlled access to the private variable.
- External code cannot modify or directly access 'secret'.


The Module Pattern:
 Groups related data and methods together.
 Hides implementation details.
Exposes only the public API.
 Achieves data encapsulation using closures.

*/
/* Q8. Arrow Functions & this Context

Original Output:
42
undefined
undefined

Explanation:
1. getValue() returns 42 because 'this' refers to the object (obj).
2. getValueArrow() returns undefined because arrow functions do not have their own 'this'.
   They inherit 'this' from the surrounding scope, which is the global scope here.
3. In delayedGetValue(), the callback passed to setTimeout is a normal function.
   Its 'this' does not refer to obj, so this.value is undefined.
*/

const obj = {
    value: 42,

    getValue: function () {
        return this.value;
    },

    getValueArrow: () => {
        return this.value;
    },

    delayedGetValue: function () {
        setTimeout(function () {
            console.log(this.value);
        }, 100);
    }
};

console.log(obj.getValue());       // 42
console.log(obj.getValueArrow());  // undefined
obj.delayedGetValue();             // undefined

const fixedObj = {
    value: 42,

    getValue: function () {
        return this.value;
    },

    // Use a normal function for object methods
    getValueArrow: function () {
        return this.value;
    },

    delayedGetValue: function () {
        // Arrow function inherits 'this' from delayedGetValue()
        setTimeout(() => {
            console.log(this.value);
        }, 100);
    }
};

console.log(fixedObj.getValue());       // 42
console.log(fixedObj.getValueArrow());  // 42
fixedObj.delayedGetValue();             // 42
//Q10

Array.prototype.myMap = function (callback, thisArg) {
    // Check if callback is a function
    if (typeof callback !== "function") {
        throw new TypeError(callback + " is not a function");
    }
    const result = new Array(this.length);
    for (let i = 0; i < this.length; i++) {
        // Process only existing elements (same as native map)
        if (i in this) {
            result[i] = callback.call(thisArg, this[i], i, this);
        }
    }
    return result;
};

// Testing
const numbers = [1, 2, 3, 4];
const doubled = numbers.myMap(function (value, index, array) {
    console.log(value, index, array);
    return value * 2;
});
console.log(doubled);


// Testing thisArg
const obj = {
    multiplier: 10
};
const result = numbers.myMap(function (value) {
    return value * this.multiplier;
}, obj);
console.log(result);
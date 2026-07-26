//Q2
const iterable = new Set([1, 2, 3]);
const arrayLike = {
    0: "a",
    1: "b",
    2: "c",
    length: 3
};
const arr1 = Array.from(iterable);
console.log("Iterable to Array:", arr1);

const arr2 = Array.from(arrayLike);
console.log("Array-like to Array:", arr2);

console.log("\nUsing for...of on iterable:");
for (const value of iterable) {
    console.log(value);
}

console.log("\nUsing for...of on arrayLike:");

try {
    for (const value of arrayLike) {
        console.log(value);
    }
} catch (error) {
    console.log(error.message);
}
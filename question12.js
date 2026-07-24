//Q12

const arr = [1, 2, 3];
const result = arr
    .map(x => {
        console.log("map:", x);
        return x * 2;
    })
    .filter(x => {
        console.log("filter:", x);
        return x > 2;
    })
    .reduce((acc, x) => {
        console.log("reduce:", x);
        return acc + x;
    }, 0);
console.log("Result:", result);

/*
Output:

map: 1
map: 2
map: 3

filter: 2
filter: 4
filter: 6

reduce: 4
reduce: 6

Result: 10
*/
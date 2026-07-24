//Q7
// 1. greet function
const greet = (name) => {
    return "Hello, " + name;
};
console.log(greet("Vidhi"));

// 2. multiply function
const multiply = (a, b) => {
    return a * b;
};
console.log(multiply(5, 4));

// 3. Person function
function Person() {
    this.age = 0;

    setInterval(() => {
        this.age++;
        console.log(this.age);
    }, 1000);
}
const person = new Person();
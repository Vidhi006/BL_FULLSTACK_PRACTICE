//Q9
const products = [
    { name: "Laptop", price: 800, inStock: true },
    { name: "Phone", price: 500, inStock: false },
    { name: "Tablet", price: 300, inStock: true }
];
// 1. Find the first product priced above $400
const expensiveProduct = products.find((product) => product.price > 400);
console.log(expensiveProduct);

// 2. Check if any product is out of stock
const outOfStock = products.some((product) => !product.inStock);
console.log(outOfStock);

// 3. Check if all products have a name longer than 3 characters
const longNames = products.every((product) => product.name.length > 3);
console.log(longNames);

/*
Output:
{ name: 'Laptop', price: 800, inStock: true }
true
true
*/
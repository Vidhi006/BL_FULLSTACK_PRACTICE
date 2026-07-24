/*
Q3. 
Use map() to apply:
- 10% discount on even-indexed items.
- 5% discount on odd-indexed items.
*/

const prices = [100, 200, 300, 400];
const discountedPrices = prices.map((price, index) => {
    if (index % 2 === 0) {
        // Even index -> 10% discount
        return price - (price * 10) / 100;
    } else {
        // Odd index -> 5% discount
        return price - (price * 5) / 100;
    }

});
console.log(discountedPrices);

// Output:
// [90, 190, 270, 380]
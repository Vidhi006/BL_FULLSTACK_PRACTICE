// Array Destructuring with Skipping & Rest

const rgb = [255, 128, 64, 32, 16];

// 1. Extract red, skip green, extract blue
let [red, , blue, ...alphaChannels] = rgb;

// Output before swapping
console.log("Red:", red);// Red: 255
console.log("Blue:", blue);// Blue: 64
console.log("Alpha Channels:", alphaChannels);// Alpha Channels: [32, 16]

// 2. Swap red and blue using destructuring (no temp variable)
[red, blue] = [blue, red];

// Output after swapping
console.log("Red:", red);// Red: 64
console.log("Blue:", blue);// Blue: 255
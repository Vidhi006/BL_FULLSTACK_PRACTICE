//Q1
// Function that returns a custom iterable object
function range(start, end) {
    return {start,end,
        // Symbol.iterator returns an iterator object
        [Symbol.iterator]() {
            let current = this.start;
            let last = this.end;

            return {
                next() {
                    if (current <= last) {
                        return {
                            value: current++,
                            done: false
                        };
                    }
                    return {
                        done: true
                    };
                }
            };
        }
    };
}

// Using for...of
for (let num of range(1, 5)) {
    console.log(num);
}
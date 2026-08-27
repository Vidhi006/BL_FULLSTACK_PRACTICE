//part a
class SearchIndex {
    constructor() {
        this.index = new Map();
    }

    addDocument(id, text) {
        const words = text.toLowerCase().split(/\s+/);
        for (const word of words) {
            if (!this.index.has(word)) {
                this.index.set(word, new Set());
            }
            this.index.get(word).add(id);
        }
    }

    search(query) {
        const words = query.toLowerCase().split(/\s+/);
        let result = null;
        for (const word of words) {
            const docs = this.index.get(word);
            if (!docs) {
                return [];
            }
            if (result === null) {
                result = new Set(docs);
            } else {
                result = new Set(
                    [...result].filter(id => docs.has(id))
                );
            }
        }
        return [...result];
    }
}
const idx = new SearchIndex();

idx.addDocument(1, "the quick brown fox");
idx.addDocument(2, "the lazy dog sleeps");
console.log(idx.search("the fox"));
console.log(idx.search("the dog")); 
console.log(idx.search("fox dog")); 


//part b
const user = {
    profile: {
        address: {
            city: "Patiala"
        }
    },

    getGreeting() {
        return "hi";
    }
};

// Optional Chaining

console.log(user?.profile?.address?.city);
// Output: Patiala

console.log(user?.profile?.phone?.number);
// Output: undefined

console.log(user?.settings?.theme ?? "default");
// Output: default

console.log(user.getSubscription?.());
// Output: undefined


// Object-to-Primitive Conversion

const money = {
    amount: 500,

    [Symbol.toPrimitive](hint) {
        if (hint === "number") {
            return this.amount;
        }

        if (hint === "string") {
            return `Rs. ${this.amount}`;
        }

        return `Money(${this.amount})`;
    }
};

console.log(+money);
// Output: 500

console.log(`${money}`);
// Output: Rs. 500

console.log(money + "");
// Output: Money(500)
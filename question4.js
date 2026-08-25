//Part A
class RandomNode {
    constructor(value) {
        this.value = value;
        this.next = null;
        this.random = null;
    }
}
function deepCopy(head) {
    if (head === null) {
        return null;
    }
    const map = new Map();
    let current = head;
    while (current !== null) {
        map.set(current, new RandomNode(current.value));
        current = current.next;
    }
    current = head;
    while (current !== null) {
        const copy = map.get(current);
        copy.next = map.get(current.next) || null;
        copy.random = map.get(current.random) || null;
        current = current.next;
    }
    return map.get(head);
}
const node1 = new RandomNode(1);
const node2 = new RandomNode(2);
const node3 = new RandomNode(3);
node1.next = node2;
node2.next = node3;
node1.random = node3;
node2.random = node1;
node3.random = node2;
const copyHead = deepCopy(node1);
console.log(copyHead);

//Part B

const original = {
    name: "Alice",
    address: {
        city: "Delhi"
    }
};

// 1. Reference copy
const refCopy = original;
refCopy.name = "Bob";
console.log(original.name);
// Output: Bob

// 2. Shallow copy
const shallow = { ...original };
shallow.address.city = "Mumbai";
console.log(original.address.city);
// Output: Mumbai

// 3. Deep copy
const deep = structuredClone(original);
deep.address.city = "Chennai";
console.log(original.address.city);
// Output: Mumbaai

// 1. Why does shallow copy affect the original, but deep copy does not?

// A shallow copy only copies the first level of the object. The nested address object is still shared between original and shallow.
// A deep copy creates a completely new copy of the nested objects also. Therefore, changing deep.address.city does not affect the original.

// 2. Two ways to deep clone an object besides structuredClone():
// const copy = JSON.parse(JSON.stringify(original));
// Limitation: It does not properly preserve things like undefined, functions, Date, Map, and Set, and it cannot handle circular references.

// Method 2: Lodash cloneDeep()

// const copy = _.cloneDeep(original);
//Limitation: It requires the Lodash library and adds an external dependency to the project.

// 3. Garbage Collection

// When we do:

// original.address = null;
// and no other variable refers to the old address object, that object becomes unreachable.

// The JavaScript engine can then reclaim its memory during a future garbage-collection cycle.

// Modern JavaScript engines such as V8 mainly use mark-and-sweep garbage collection.
// Mark-and-sweep starts from reachable objects (roots) and marks everything that can be reached. Objects that cannot be reached are considered garbage and can be removed.
// Circular references do not cause a memory leak because the collector checks reachability, not just reference counts.

// For example:
// const a = {};
// const b = {};

// a.b = b;
// b.a = a;

// Even though a and b reference each other, if nothing else can reach them, they are both unreachable and can be garbage-collected.
//A simple reference-counting system could fail here because both objects still have a reference count greater than zero.

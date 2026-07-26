//Q9

// WeakSet to store processed nodes
const visitedNodes = new WeakSet();
function processNode(node) {
  // Check if the node has already been processed
  if (visitedNodes.has(node)) {
    return "Already processed";
  }
  // Add the node to the WeakSet
  visitedNodes.add(node);
  return "Processing...";
}

// Example (DOM-like objects)

const node1 = {
  tagName: "div",
  id: "header"
};

const node2 = {
  tagName: "p",
  id: "para1"
};

console.log(processNode(node1)); // Processing...
console.log(processNode(node1)); // Already processed
console.log(processNode(node2)); // Processing...
console.log(processNode(node2)); // Already processed

// Garbage Collection Example
let node3 = {
  tagName: "span",
  id: "text1"
};
console.log(processNode(node3)); // Processing...

// Remove the only external reference
node3 = null;

/*
The object is now eligible for garbage collection
because WeakSet stores only a weak reference.
*/
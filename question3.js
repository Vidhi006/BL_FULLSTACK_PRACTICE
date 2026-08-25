//Part A
class Node {
    constructor(value) {
        this.value = value;
        this.next = null;
    }
}

function mergeKListsBruteForce(lists) {
    const values = [];
    for (const head of lists) {
        let current = head;
        while (current !== null) {
            values.push(current.value);
            current = current.next;
        }
    }
    values.sort((a, b) => a - b);
    const dummy = new Node(0);
    let current = dummy;
    for (const value of values) {
        current.next = new Node(value);
        current = current.next;
    }
    return dummy.next;
}


//Part B
class MinHeap {
    constructor() {
        this.heap = [];
    }

    size() {
        return this.heap.length;
    }

    push(node) {
      this.heap.push(node);
        let index = this.heap.length - 1;
        while (index > 0) {
            const parent = Math.floor((index - 1) / 2);
            if (this.heap[parent].value <= this.heap[index].value) {
                break;
            }
            [this.heap[parent], this.heap[index]] =
            [this.heap[index], this.heap[parent]];
            index = parent;
        }
    }

    pop() {
        if (this.heap.length === 0) {
            return null;
        }

        if (this.heap.length === 1) {
            return this.heap.pop();
        }

        const min = this.heap[0];

        this.heap[0] = this.heap.pop();

        let index = 0;
        while (true) {
            let smallest = index;
            const left = 2*index+1;
            const right = 2*index+2;
          if (
                left < this.heap.length &&
                this.heap[left].value < this.heap[smallest].value
            ) {
                smallest = left;
            }
            if (
                right < this.heap.length &&
                this.heap[right].value < this.heap[smallest].value
            ) {
                smallest = right;
            }
            if (smallest === index) {
                break;
            }
            [this.heap[index], this.heap[smallest]] =
            [this.heap[smallest], this.heap[index]];
            index = smallest;
        }
        return min;
    }
}


function mergeKLists(lists) {
    const minHeap = new MinHeap();
    for (const head of lists) {
        if (head !== null) {
            minHeap.push(head);
        }
    }
    const dummy = new Node(0);
    let tail = dummy;
    while (minHeap.size() > 0) {
        const smallest = minHeap.pop();
        tail.next = smallest;
        tail = tail.next;
        if (smallest.next !== null) {
            minHeap.push(smallest.next);
        }
    }
    return dummy.next;
}
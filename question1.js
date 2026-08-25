class Node{
    constructor(value){
        this.value = value;
        this.next = null;
    }
}
class LinkedList{
    constructor(){
        this.head = null;
    }
    append(value){
        const newNode = new Node(value);
        if(this.head === null){
            this.head = newNode;
            return;
        }
        let current = this.head;
        while(current.next != null){
            current = current.next;
        }
        current.next = newNode;
    }
    toArray(){
        const res = [];
        let curr = this.head;
        while(curr!=null){
            res.push(curr.value);
            curr = curr.next;
        }
        return res;
    }
    reverse(){
        let prev =null;
        let curr =this.head;
        while(curr != null){
            let next = curr.next;
            curr.next =prev;
            prev = curr;
            curr = next;
        }
        this.head = prev;
    }
}
const list = new LinkedList();

list.append(1);
list.append(2);
list.append(3);
list.append(4);
console.log(list.toArray());
list.reverse();
console.log(list.toArray());
/**
 * Here the DSA we are going to do is linkedlist like singly and doubled linked list
 * using linkedlist instead of arrays is we dont have a value in linkedllist and as much as quick for lookup and get the elements
 * 
 * @author Meganathan 
 */


// create a new class node
class Node {

    constructor(data) {
        this.data = data;
        this.next = null;
    }
}


// create our own linkedlist
class LinkedList {

    // first set the head vanthu null
    constructor() {
        this.head = null;
    }

    append(value) {

        let newNode = new Node(value);

        if (!this.head) {
            this.head = newNode;
            return;
        }

        else {
            let current = this.head;

            while (current.next != null) {
                current = current.next;
            }

            current.next = newNode;
        }
    }

    printList() {

        let current = this.head;

        while (current != null) {
            console.log(current.data);
            current = current.next;
        }

    }
}

let list = new LinkedList();
list.append(10);
list.append(20);
list.append(30);
list.printList();

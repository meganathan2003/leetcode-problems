/**
 * Here we are implement the Queue in DSA and queue follow the FIFO first in and first out and
 * is queue ENQUEUE means insert the value and DEQUEUE means remove the value
 * 
 * 
 * 1. and we will use the rear and front
 * @author Meganathan
 * 
 */



class Queue {
    #front;
    #rear;
    #size;
    #arr;
    #capacity;

    constructor() {
        this.#front = 0;
        this.#rear = -1;
        this.#size = 0;
        this.#capacity = 4;
        this.#arr = new Array(this.#capacity);
    }

    enqueue(data) {
        if (!this.isFull()) {
            this.#rear = (this.#rear + 1) % this.#capacity; //  (-1 + 1) % 4 = 0;
            this.#arr[this.#rear] = data;
            this.#size++;
        } else {
            console.error("Queue is Full");
        }
    }

    dequeue() {
        if (this.isEmpty()) {
            throw new Error("Queue is Empty");
        }

        let data = this.#arr[this.#front];

        this.#arr[this.#front] = undefined;
        this.#front = (this.#front + 1) % this.#capacity;
        this.#size--;

        return data;
    }

    // method for peek
    peek() {
        return this.#arr[this.#front];
    }

    isFull() {
        return this.#size === this.#capacity;
    }

    isEmpty() {
        return this.#size === 0;
    }

    show() {
        for (let i = 0; i < this.#size; i++) {
            let index = (this.#front + i) % this.#capacity;
            console.log(this.#arr[index]);
        }
    }
}

let queue = new Queue();

queue.enqueue(10);
queue.enqueue(20);
queue.enqueue(30);
queue.enqueue(40);


console.log("Dequeued:", queue.dequeue());
console.log("Dequeued:", queue.dequeue());
console.log("peek", queue.peek());

// now insert the new element
queue.enqueue(10);




queue.show();

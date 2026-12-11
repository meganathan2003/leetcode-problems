/**
 * Here the i implemented the own stack with using the js and there a few methods push and pop and peek
 * satck we are using the real world is browser context and redo and undo stack follows the LIFO
 * 
 * 
 * @author Meganathan
 */


class Stack {

    #items = [];
    top;
    size;

    constructor() {
        this.top = -1;
        this.size = 0;
    }

    push(data) {
        this.#items[++this.top] = data;
        this.size++;
    }

    pop() {
        if (this.top === -1) {
            console.log("Stack Underflow");
            return undefined;
        }

        this.size--;
        return this.#items[this.top--];
    }

    peek() {
        if (this.top === -1) {
            console.log("Stack is Empty");
            return undefined;
        }

        return this.#items[this.top];
    }

    printStack() {
        for (let i = 0; i <= this.top; i++) {
            console.log(this.#items[i]);
        }
    }
}

let stack = new Stack();

stack.push(10);
stack.push(20);
stack.push(30);
stack.pop();
stack.printStack();

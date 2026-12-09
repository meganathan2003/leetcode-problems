/**
 * @param {integer} init
 * @return { increment: Function, decrement: Function, reset: Function }
 */
var createCounter = function (init) {

    return {
        count: init,

        increment() {
            this.count++;
            return this.count;
        },
        decrement() {
            if (this.count <= 0) {
                this.count--;
                return this.count;
            }
            this.count--;
            return this.count;

        },
        reset() {
            this.count = init;
            return init;
        }

    }
};


const init = 5;
const calls = ["increment", "reset", "decrement"];

/**
 * const counter = createCounter(5)
 * counter.increment(); // 6
 * counter.reset(); // 5
 * counter.decrement(); // 4
 */
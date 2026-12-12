/**
 * @param {string} s
 * @return {number}
 */
var minLength = function (s) {

    let stack = [];

    for (let char of s) {

        let top = stack[stack.length - 1]; // this trace the last ele

        if ((top === 'A' && char === 'B') || (top === 'C' && char === 'D')) {
            stack.pop();
        }
        else {
            stack.push(char);
        }
    }
    return stack.length;
};

const s = "ABFCACDB";

console.log(minLength(s));

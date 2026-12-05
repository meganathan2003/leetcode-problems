/**
 * @param {string} val
 * @return {Object}
 */
var expect = function (val) {


    return {

        toBe: function (anotherValue) {
            if (val === anotherValue) {
                return true;
            }
            throw new Error("Not Equal");
        },

        notToBe: function (anotherValue) {
            if (val !== anotherValue) {
                return true;
            }
            throw new Error("Equal");
        }
    }


};

console.log(expect(5).toBe(5));

/**
 * expect(5).toBe(5); // true
 * expect(5).notToBe(5); // throws "Equal"
 */
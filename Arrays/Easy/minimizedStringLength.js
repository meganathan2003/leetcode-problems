/**
 * @param {string} s
 * @return {number}
 */
var minimizedStringLength = function (s) {

    let results = new Set();

    for (const char of s) {
        results.add(char);
    }

    return results.size;
};

const s = "aaabc";

console.log(minimizedStringLength(s));

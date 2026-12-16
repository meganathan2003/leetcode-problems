/**
 * @param {number} n
 * @return {boolean}
 */
var isFascinating = function (n) {

    // 783

    const str = n.toString() + (n * 2).toString() + (n * 3).toString();

    if (str.length !== 9) return false;

    const set = new Set(str);

    if (set.size !== 9 || set.has('0')) {
        return false;
    }

    return true;
};
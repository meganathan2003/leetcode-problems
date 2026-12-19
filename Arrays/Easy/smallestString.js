/**
 * @param {string} s
 * @return {string}
 */
var smallestString = function (s) {


    
    let arr = s.split("");

    let i = 0;

    while (i < arr.length && arr[i] === 'a') {
        i++;
    }

    if (i === arr.length) {
        arr[arr.length - 1] = 'z';
        return arr.join("");
    }

    while (i < arr.length && arr[i] !== 'a') {
        arr[i] = String.fromCharCode(arr[i] .charCodeAt(0) - 1);
        i++;
    }

    return arr.join("");
};
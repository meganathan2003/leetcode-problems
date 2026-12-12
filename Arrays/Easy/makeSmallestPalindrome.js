/**
 * @param {string} s
 * @return {string}
 */
var makeSmallestPalindrome = function (s) {


    let left = 0;
    let right = s.length - 1;
    let splitArr = s.split("");

    while (left < right) {

        if (splitArr[left] !== splitArr[right]) {

            // check the smaller one
            if (splitArr[right] < splitArr[left]) {
                splitArr[left] = splitArr[right];

            }
            else {
                splitArr[right] = splitArr[left];
            }
        }
        left++;
        right--;
    }

    return splitArr.join("");
};

const s = "egcfe";
console.log(makeSmallestPalindrome(s));


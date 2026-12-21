/**
 * @param {number[]} nums
 * @return {number}
 */
var countBeautifulPairs = function (nums) {


    let count = 0;

    for (let i = 0; i < nums.length; i++) {
        for (let j = i + 1; j < nums.length; j++) {

            let firstNumber = Number(String(nums[i])[0]);
            let lastNumber = nums[j] % 10;

            if (gcd(firstNumber, lastNumber) === 1) {
                count++;
            }
        }
    }
    return count;


};

//  crate the gcd function dhu Euclidean Algorithm
function gcd(a, b) {
    while (b !== 0) {
        let temp = b;
        b = a % b;
        a = temp;
    }
    return a;

}
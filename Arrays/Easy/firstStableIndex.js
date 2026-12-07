/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var firstStableIndex = function (nums, k) {


    for (let i = 0; i < nums.length; i++) {

        let leftMax = -Infinity;
        let rightMin = Infinity;


        for (let j = 0; j <= i; j++) {
            leftMax = Math.max(leftMax, nums[j]);
        }

        for (let j = i; j < nums.length; j++) {
            rightMin = Math.min(rightMin, nums[j]);
        }

        // now we have to check the score for stability
        if (leftMax - rightMin <= k) {
            return i;
        }
    }

    return -1;


};

const nums = [5, 0, 1, 4];
const k = 3;

console.log(firstStableIndex(nums, k));

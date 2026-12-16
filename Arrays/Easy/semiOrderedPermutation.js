/**
 * @param {number[]} nums
 * @return {number}
 */
var semiOrderedPermutation = function (nums) {


    // [2, 4, 3, 1];

    let oneIndex = nums.indexOf(1); // 3
    let nIndex = nums.indexOf(nums.length); // 1

    // 2 + (4 - 1 - 1) = 2 + 2 = 4
    let ops = oneIndex + (nums.length - nIndex - 1);    

    if (oneIndex > nIndex) { // 3 > 1
        ops--;
    }

    return ops;


};
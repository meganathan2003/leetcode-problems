/**
 * @param {number[]} nums
 * @return {number[]}
 */
var findValidElements = function (nums) {

    let results = [];


    for (let i = 0; i < nums.length; i++) {

        // first index and last index always true 
        if (i === 0 || i === nums.length - 1) {
            results.push(nums[i]);
            continue;
        }


        let isGreaterLeft = true;
        let isGreaterRight = true;

        // now we have check the left side using for
        for (let j = 0; j < i; j++) {
            if (nums[i] <= nums[j]) {
                isGreaterLeft = false;
                break;
            }
        }


        // now we haave to check the right side
        for (let j = i + 1; j < nums.length; j++) {
            if (nums[i] <= nums[j]) {
                isGreaterRight = false;
                break;
            }
        }


        // check if both one of them is true add that
        if (isGreaterLeft || isGreaterRight) {
            results.push(nums[i]);
        }
    }

    return results;

};


const nums = [1, 2, 4, 2, 3, 2];

console.log(findValidElements(nums));

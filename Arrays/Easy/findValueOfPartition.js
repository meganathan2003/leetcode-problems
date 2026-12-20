var findValueOfPartition = function (nums) {
    nums.sort((a, b) => a - b);

    let min = Infinity;

    for (let i = 1; i < nums.length; i++) {
        let diff = nums[i] - nums[i - 1];

        min = Math.min(min, diff);
    }

    return min;
};